export type Matrix = number[][];

export type InverseStep = {
  label: string;
  matrix?: Matrix;
  value?: number;
};

export type GaussJordanStep = {
  label: string;
  matrix: Matrix;
};

export function createMatrix(rows: number, cols: number): Matrix {
  const m: Matrix = [];
  for (let i = 0; i < rows; i++) {
    m.push(new Array(cols).fill(0));
  }
  return m;
}

// Remove a linha e a coluna indicadas, retornando a submatriz usada no cálculo do menor.
function getMinor(matrix: Matrix, row: number, col: number): Matrix {
  const result: Matrix = [];
  for (let i = 0; i < matrix.length; i++) {
    if (i === row) continue;
    const newRow: number[] = [];
    for (let j = 0; j < matrix[i].length; j++) {
      if (j === col) continue;
      newRow.push(matrix[i][j]);
    }
    result.push(newRow);
  }
  return result;
}

// Determinante por expansão de Laplace na primeira linha (recursivo).
// Casos base: 1x1 e 2x2 (ad - bc) para evitar recursão desnecessária.
export function determinant(matrix: Matrix): number {
  const n = matrix.length;
  if (n === 1) return matrix[0][0];
  if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];

  let det = 0;
  for (let j = 0; j < n; j++) {
    // Sinal alternado (-1)^j multiplica o elemento da 1ª linha pelo det do menor
    const sinal = j % 2 === 0 ? 1 : -1;
    det += sinal * matrix[0][j] * determinant(getMinor(matrix, 0, j));
  }
  return det;
}

// Cofator A_ij = (-1)^(i+j) * det(menor_ij)
function cofactor(matrix: Matrix, row: number, col: number): number {
  const sinal = (row + col) % 2 === 0 ? 1 : -1;
  return sinal * determinant(getMinor(matrix, row, col));
}

export function cofactorMatrix(matrix: Matrix): Matrix {
  const n = matrix.length;
  const result = createMatrix(n, n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      result[i][j] = cofactor(matrix, i, j);
    }
  }
  return result;
}

export function transpose(matrix: Matrix): Matrix {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = createMatrix(cols, rows);
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      result[j][i] = matrix[i][j];
    }
  }
  return result;
}

function scalarMultiply(matrix: Matrix, scalar: number): Matrix {
  return matrix.map((row) => row.map((v) => v * scalar));
}

// Inversa pelo método da adjunta: A^-1 = (1/det(A)) * adj(A),
// onde adj(A) é a transposta da matriz dos cofatores.
export function inverseByAdjoint(matrix: Matrix): {
  steps: InverseStep[];
  result: Matrix | null;
} {
  const steps: InverseStep[] = [];

  steps.push({ label: "Matriz original", matrix: structuredClone(matrix) });

  const det = determinant(matrix);
  steps.push({ label: "Determinante da matriz", value: det });

  // Se det(A) = 0 a matriz é singular e não admite inversa
  if (det === 0) {
    steps.push({ label: "A matriz é singular (det = 0), não possui inversa." });
    return { steps, result: null };
  }

  const cof = cofactorMatrix(matrix);
  steps.push({ label: "Matriz dos cofatores", matrix: structuredClone(cof) });

  const adj = transpose(cof);
  steps.push({
    label: "Matriz adjunta (transposta dos cofatores)",
    matrix: structuredClone(adj),
  });

  const inv = scalarMultiply(adj, 1 / det);
  steps.push({
    label: `Matriz inversa (1/${det} × Adjunta)`,
    matrix: structuredClone(inv),
  });

  return { steps, result: inv };
}

// Método de Gauss-Jordan com pivoteamento parcial.
// Reduz a matriz aumentada [A|b] à forma escalonada reduzida.
// O lado direito final é a solução do sistema.
export function gaussJordan(
  coefficients: Matrix,
  constants: number[]
): { steps: GaussJordanStep[]; result: number[] | null } {
  const steps: GaussJordanStep[] = [];
  const n = coefficients.length;

  // Monta a matriz aumentada [A | b]
  const A: Matrix = coefficients.map((row, i) => [...row, constants[i]]);
  steps.push({ label: "Matriz aumentada [A|b]", matrix: structuredClone(A) });

  for (let col = 0; col < n; col++) {
    // Pivoteamento parcial: escolhe a linha com maior |valor| na coluna atual,
    // o que reduz erros de arredondamento e evita divisão por zero.
    let pivotRow = col;
    let maxAbs = Math.abs(A[col][col]);
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(A[r][col]) > maxAbs) {
        maxAbs = Math.abs(A[r][col]);
        pivotRow = r;
      }
    }

    if (maxAbs < 1e-10) {
      steps.push({
        label: "Sistema sem solução única (pivô nulo).",
        matrix: structuredClone(A),
      });
      return { steps, result: null };
    }

    if (pivotRow !== col) {
      [A[col], A[pivotRow]] = [A[pivotRow], A[col]];
      steps.push({
        label: `Troca: L${col + 1} ↔ L${pivotRow + 1}`,
        matrix: structuredClone(A),
      });
    }

    // Normaliza a linha do pivô: L_col ← L_col / pivô  (faz A[col][col] = 1)
    const pivot = A[col][col];
    for (let j = 0; j <= n; j++) {
      A[col][j] /= pivot;
    }
    steps.push({
      label: `L${col + 1} ← L${col + 1} / ${formatNum(pivot)}`,
      matrix: structuredClone(A),
    });

    // Zera os outros elementos da coluna: L_r ← L_r - A[r][col] * L_col
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const fator = A[r][col];
      if (fator === 0) continue;
      for (let j = 0; j <= n; j++) {
        A[r][j] -= fator * A[col][j];
      }
      steps.push({
        label: `L${r + 1} ← L${r + 1} - (${formatNum(fator)}) × L${col + 1}`,
        matrix: structuredClone(A),
      });
    }
  }

  // Após a redução, a última coluna contém os valores das incógnitas
  const result = A.map((row) => row[n]);
  steps.push({ label: "Solução encontrada", matrix: structuredClone(A) });

  return { steps, result };
}

function formatNum(n: number): string {
  if (Number.isInteger(n)) return n.toString();
  return n.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
}
