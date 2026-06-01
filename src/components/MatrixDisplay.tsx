"use client";

import { Matrix } from "@/lib/matrix";

type Props = {
  matrix: Matrix;
  label?: string;
};

function fmt(n: number): string {
  if (Number.isInteger(n)) return n.toString();
  return (Math.round(n * 10000) / 10000).toString();
}

export function MatrixDisplay({ matrix, label }: Props) {
  return (
    <div className="mb-4">
      {label && <p className="text-sm font-semibold text-gray-200 mb-1">{label}</p>}
      <div className="inline-block border-l-2 border-r-2 border-gray-500 px-3 py-2">
        {matrix.map((row, i) => (
          <div key={i} className="flex gap-4 mb-1 last:mb-0">
            {row.map((val, j) => (
              <span key={j} className="w-16 text-center text-sm font-mono text-gray-100">
                {fmt(val)}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
