"use client";

import { useState } from "react";
import Link from "next/link";
import { createMatrix, inverseByAdjoint, Matrix } from "@/lib/matrix";
import { MatrixInput } from "@/components/MatrixInput";
import { MatrixDisplay } from "@/components/MatrixDisplay";

type Resultado = ReturnType<typeof inverseByAdjoint>;

export default function InversaPage() {
  const [size, setSize] = useState(3);
  const [matrix, setMatrix] = useState<Matrix>(createMatrix(3, 3));
  const [resultado, setResultado] = useState<Resultado | null>(null);

  function trocarTamanho(n: number) {
    if (n < 1 || n > 10) return;
    setSize(n);
    setMatrix(createMatrix(n, n));
    setResultado(null);
  }

  function calcular() {
    setResultado(inverseByAdjoint(matrix));
  }

  function limpar() {
    setMatrix(createMatrix(size, size));
    setResultado(null);
  }

  return (
    <main className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-blue-400 hover:underline text-sm">
          ← Voltar
        </Link>
        <h1 className="text-2xl font-bold mt-4 mb-6">
          Matriz Inversa — Método da Adjunta
        </h1>

        <section className="bg-gray-800 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <label className="text-sm text-gray-300">Tamanho da matriz:</label>
            <input
              type="number"
              min={1}
              max={10}
              value={size}
              onChange={(e) => trocarTamanho(parseInt(e.target.value) || 1)}
              className="w-20 h-10 text-center bg-gray-700 border border-gray-600 rounded text-white focus:border-blue-500 focus:outline-none"
            />
            <span className="text-gray-400 text-sm">
              ({size}×{size})
            </span>
          </div>

          <MatrixInput matrix={matrix} onChange={setMatrix} label="Insira os valores:" />

          <div className="flex gap-3 mt-4">
            <button
              onClick={calcular}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded font-medium"
            >
              Calcular Inversa
            </button>
            <button
              onClick={limpar}
              className="px-6 py-2 bg-gray-600 hover:bg-gray-700 rounded font-medium"
            >
              Limpar
            </button>
          </div>
        </section>

        {resultado && (
          <section className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Passo a passo</h2>
            <div className="space-y-4">
              {resultado.steps.map((step, idx) => (
                <div key={idx} className="border-l-4 border-blue-500 pl-4">
                  <p className="text-sm font-medium text-blue-300 mb-1">
                    Passo {idx + 1}: {step.label}
                  </p>
                  {step.value !== undefined && (
                    <p className="text-lg font-mono text-yellow-300">
                      det = {step.value}
                    </p>
                  )}
                  {step.matrix && <MatrixDisplay matrix={step.matrix} />}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
