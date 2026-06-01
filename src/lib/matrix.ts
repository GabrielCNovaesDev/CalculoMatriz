export type Matrix = number[][];

export interface InverseStep {
  label: string;
  matrix?: Matrix;
  value?: number;
}

export interface GaussJordanStep {
  label: string;
  matrix: Matrix;
  augmented?: number[];
}

export function createMatrix(rows: number, cols: number): Matrix {
  return Array.from({ length: rows }, () => Array(cols).fill(0));
}

export function getMinor(matrix: Matrix, row: number, col: number): Matrix {
  return matrix
    .filter((_, i) => i !== row)
    .map((r) => r.filter((_, j) => j !== col));
}

export function determinant(matrix: Matrix): number {
  const n = matrix.length;
  if (n === 1) return matrix[0][0];
  if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];

  let det = 0;
  for (let j = 0; j < n; j++) {
    const minor = getMinor(matrix, 0, j);
    const cofactor = Math.pow(-1, j) * matrix[0][j] * determinant(minor);
    det += cofactor;
  }
  return det;
}

export function cofactor(matrix: Matrix, row: number, col: number): number {
  const minor = getMinor(matrix, row, col);
  return Math.pow(-1, row + col) * determinant(minor);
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
  const n = matrix.length;
  const m = matrix[0].length;
  const result = createMatrix(m, n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      result[j][i] = matrix[i][j];
    }
  }
  return result;
}

export function scalarMultiply(matrix: Matrix, scalar: number): Matrix {
  return matrix.map((row) => row.map((val) => val * scalar));
}

export function inverseByAdjoint(matrix: Matrix): { steps: InverseStep[]; result: Matrix | null } {
  const steps: InverseStep[] = [];
  const n = matrix.length;

  steps.push({ label: "Matriz original", matrix: structuredClone(matrix) });

  const det = determinant(matrix);
  steps.push({ label: "Determinante da matriz", value: det });

  if (det === 0) {
    steps.push({ label: "A matriz é singular (det = 0), não possui inversa." });
    return { steps, result: null };
  }

  const cofMatrix = cofactorMatrix(matrix);
  steps.push({ label: "Matriz dos cofatores", matrix: structuredClone(cofMatrix) });

  const adjoint = transpose(cofMatrix);
  steps.push({ label: "Matriz adjunta (transposta dos cofatores)", matrix: structuredClone(adjoint) });

  const inverse = scalarMultiply(adjoint, 1 / det);
  steps.push({ label: `Matriz inversa (1/${det} × Adjunta)`, matrix: structuredClone(inverse) });

  return { steps, result: inverse };
}

export function gaussJordan(
  coefficients: Matrix,
  constants: number[]
): { steps: GaussJordanStep[]; result: number[] | null } {
  const steps: GaussJordanStep[] = [];
  const n = coefficients.length;

  const augmented: Matrix = coefficients.map((row, i) => [...row, constants[i]]);

  steps.push({ label: "Matriz aumentada [A|b]", matrix: structuredClone(augmented) });

  for (let col = 0; col < n; col++) {
    let pivotRow = -1;
    let maxVal = 0;
    for (let row = col; row < n; row++) {
      if (Math.abs(augmented[row][col]) > maxVal) {
        maxVal = Math.abs(augmented[row][col]);
        pivotRow = row;
      }
    }

    if (maxVal < 1e-10) {
      steps.push({ label: "Sistema sem solução única (pivô nulo).", matrix: structuredClone(augmented) });
      return { steps, result: null };
    }

    if (pivotRow !== col) {
      [augmented[col], augmented[pivotRow]] = [augmented[pivotRow], augmented[col]];
      steps.push({
        label: `Troca: L${col + 1} ↔ L${pivotRow + 1}`,
        matrix: structuredClone(augmented),
      });
    }

    const pivot = augmented[col][col];
    for (let j = 0; j <= n; j++) {
      augmented[col][j] /= pivot;
    }
    steps.push({
      label: `L${col + 1} ← L${col + 1} / ${formatNum(pivot)}`,
      matrix: structuredClone(augmented),
    });

    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const factor = augmented[row][col];
      if (factor === 0) continue;
      for (let j = 0; j <= n; j++) {
        augmented[row][j] -= factor * augmented[col][j];
      }
      steps.push({
        label: `L${row + 1} ← L${row + 1} - (${formatNum(factor)}) × L${col + 1}`,
        matrix: structuredClone(augmented),
      });
    }
  }

  const result = augmented.map((row) => row[n]);
  steps.push({ label: "Solução encontrada", matrix: structuredClone(augmented) });

  return { steps, result };
}

function formatNum(n: number): string {
  return Number.isInteger(n) ? n.toString() : n.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
}
