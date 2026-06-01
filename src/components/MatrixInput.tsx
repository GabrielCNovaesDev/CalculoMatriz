"use client";

import { Matrix } from "@/lib/matrix";

interface MatrixInputProps {
  matrix: Matrix;
  onChange: (matrix: Matrix) => void;
  label?: string;
}

export function MatrixInput({ matrix, onChange, label }: MatrixInputProps) {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;

  function handleChange(i: number, j: number, value: string) {
    const num = value === "" || value === "-" ? 0 : parseFloat(value);
    const newMatrix = matrix.map((row) => [...row]);
    newMatrix[i][j] = isNaN(num) ? 0 : num;
    onChange(newMatrix);
  }

  return (
    <div>
      {label && <p className="text-sm font-medium text-gray-300 mb-2">{label}</p>}
      <div className="inline-block">
        <div className="border-l-2 border-r-2 border-gray-500 px-2 py-1">
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} className="flex gap-1 mb-1 last:mb-0">
              {Array.from({ length: cols }, (_, j) => (
                <input
                  key={j}
                  type="number"
                  step="any"
                  value={matrix[i][j] === 0 ? "" : matrix[i][j]}
                  onChange={(e) => handleChange(i, j, e.target.value)}
                  className="w-16 h-10 text-center bg-gray-800 border border-gray-600 rounded text-white text-sm focus:border-blue-500 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  placeholder="0"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
