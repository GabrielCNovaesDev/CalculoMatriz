import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-3xl font-bold mb-2">Calculadora Matricial</h1>
        <p className="text-gray-400 mb-10">
          Ferramentas de álgebra linear com resolução passo a passo
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          <Link
            href="/inversa"
            className="block p-6 bg-gray-800 rounded-lg border border-gray-700 hover:border-blue-500 group"
          >
            <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-400">
              Matriz Inversa
            </h2>
            <p className="text-gray-400 text-sm">
              Método da adjunta: menores, cofatores, determinante e inversa.
            </p>
          </Link>

          <Link
            href="/gauss-jordan"
            className="block p-6 bg-gray-800 rounded-lg border border-gray-700 hover:border-green-500 group"
          >
            <h2 className="text-xl font-semibold mb-2 group-hover:text-green-400">
              Gauss-Jordan
            </h2>
            <p className="text-gray-400 text-sm">
              Resolução de sistemas lineares com escalonamento completo.
            </p>
          </Link>
        </div>

        <p className="text-xs text-gray-500 mt-10">
          Projeto de Álgebra Linear — Prof. Elton Franceschi
        </p>
      </div>
    </main>
  );
}
