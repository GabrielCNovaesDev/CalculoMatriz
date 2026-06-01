"use client";

import { Matrix } from "@/lib/matrix";

type Props = {
  matrix: Matrix;
  onChange: (m: Matrix) => void;
  label?: string;
};

const cellClass =
  "w-16 h-10 text-center bg-gray-800 border border-gray-600 rounded text-white text-sm focus:border-blue-500 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";

export function MatrixInput({ matrix, onChange, label }: Props) {
  function update(i: number, j: number, value: string) {
    const num = value === "" || value === "-" ? 0 : parseFloat(value);
    const novo = matrix.map((row) => [...row]);
    novo[i][j] = Number.isNaN(num) ? 0 : num;
    onChange(novo);
  }

  return (
    <div>
      {label && <p className="text-sm font-medium text-gray-300 mb-2">{label}</p>}
      <div className="inline-block border-l-2 border-r-2 border-gray-500 px-2 py-1">
        {matrix.map((row, i) => (
          <div key={i} className="flex gap-1 mb-1 last:mb-0">
            {row.map((val, j) => (
              <input
                key={j}
                type="number"
                step="any"
                value={val === 0 ? "" : val}
                onChange={(e) => update(i, j, e.target.value)}
                placeholder="0"
                className={cellClass}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
