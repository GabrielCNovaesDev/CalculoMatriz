"use client";

import { Matrix } from "@/lib/matrix";

interface MatrixDisplayProps {
  matrix: Matrix;
  label?: string;
}

export function MatrixDisplay({ matrix, label }: MatrixDisplayProps) {
  return (
    <div className="mb-4">
      {label && <p className="text-sm font-semibold text-gray-200 mb-1">{label}</p>}
      <div className="inline-block">
        <div className="border-l-2 border-r-2 border-gray-500 px-3 py-2">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-4 mb-1 last:mb-0">
              {row.map((val, j) => (
                <span key={j} className="w-16 text-center text-sm font-mono text-gray-100">
                  {formatValue(val)}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function formatValue(n: number): string {
  if (Number.isInteger(n)) return n.toString();
  const rounded = Math.round(n * 10000) / 10000;
  return rounded.toString();
}
