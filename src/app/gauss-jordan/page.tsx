"use client";

import { useState } from "react";
import { createMatrix, gaussJordan, Matrix } from "@/lib/matrix";
import { MatrixInput } from "@/components/MatrixInput";
import { MatrixDisplay } from "@/components/MatrixDisplay";
import Link from "next/link";

export default function GaussJordanPage() {
  const [numEqs, setNumEqs] = useState(3);
  const [coefficients, setCoefficients] = useState<Matrix>(createMatrix(3, 3));
  const [constants, setConstants] = useState<number[]>([0, 0, 0]);
  const [steps, setSteps] = useState<ReturnType<typeof gaussJordan> | null>(null);

  function handleSizeChange(n: number) {
    if (n < 1 || n > 10) return;
    setNumEqs(n);
    setCoefficients(createMatrix(n, n));
    setConstants(Array(n).fill(0));
    setSteps(null);
  }

  function handleConstantChange(i: number, value: string) {
    const num = value === "" || value === "-" ? 0 : parseFloat(value);
    const newConstants = [...constants];
    newConstants[i] = isNaN(num) ? 0 : num;
    setConstants(newConstants);
  }

  function calculate() {
    const result = gaussJordan(coefficients, constants);
    setSteps(result);
  }

  function clear() {
    setCoefficients(createMatrix(numEqs, numEqs));
    setConstants(Array(numEqs).fill(0));
    setSteps(null);
  }

  return (
    <main className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-blue-400 hover:underline text-sm">
          ← Voltar
        </Link>
        <h1 className="text-2xl font-bold mt-4 mb-6">Gauss-Jordan — Sistemas Lineares</h1>

        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <label className="text-sm text-gray-300">Número de equações/variáveis:</label>
            <input
              type="number"
              min={1}
              max={10}
              value={numEqs}
              onChange={(e) => handleSizeChange(parseInt(e.target.value) || 1)}
              className="w-20 h-10 text-center bg-gray-700 border border-gray-600 rounded text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex gap-6 items-start flex-wrap">
            <MatrixInput
              matrix={coefficients}
              onChange={setCoefficients}
              label="Coeficientes (A):"
            />

            <div>
              <p className="text-sm font-medium text-gray-300 mb-2">Constantes (b):</p>
              <div className="border-l-2 border-r-2 border-gray-500 px-2 py-1">
                {constants.map((val, i) => (
                  <div key={i} className="mb-1 last:mb-0">
                    <input
                      type="number"
                      step="any"
                      value={val === 0 ? "" : val}
                      onChange={(e) => handleConstantChange(i, e.target.value)}
                      className="w-16 h-10 text-center bg-gray-800 border border-gray-600 rounded text-white text-sm focus:border-blue-500 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      placeholder="0"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={calculate}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded font-medium transition-colors"
            >
              Resolver Sistema
            </button>
            <button
              onClick={clear}
              className="px-6 py-2 bg-gray-600 hover:bg-gray-700 rounded font-medium transition-colors"
            >
              Limpar
            </button>
          </div>
        </div>

        {steps && (
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Passo a Passo</h2>

            {steps.result && (
              <div className="mb-6 p-4 bg-green-900/30 border border-green-700 rounded">
                <p className="font-semibold text-green-300 mb-2">Solução:</p>
                <div className="flex gap-4 flex-wrap">
                  {steps.result.map((val, i) => (
                    <span key={i} className="font-mono text-green-200">
                      x<sub>{i + 1}</sub> = {Number.isInteger(val) ? val : val.toFixed(4)}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              {steps.steps.map((step, idx) => (
                <div key={idx} className="border-l-4 border-green-500 pl-4">
                  <p className="text-sm font-medium text-green-300 mb-1">
                    Passo {idx + 1}: {step.label}
                  </p>
                  {step.matrix && <MatrixDisplay matrix={step.matrix} />}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
