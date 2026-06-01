import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-3xl font-bold mb-2">Calculadora Matricial</h1>
        <p className="text-gray-400 mb-10">
          Ferramentas de álgebra linear com passo a passo
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          <Link
            href="/inversa"
            className="block p-6 bg-gray-800 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors group"
          >
            <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
              Matriz Inversa
            </h2>
            <p className="text-gray-400 text-sm">
              Método da matriz adjunta: calcula menores, cofatores, determinante e a inversa.
            </p>
          </Link>

          <Link
            href="/gauss-jordan"
            className="block p-6 bg-gray-800 rounded-lg border border-gray-700 hover:border-green-500 transition-colors group"
          >
            <h2 className="text-xl font-semibold mb-2 group-hover:text-green-400 transition-colors">
              Gauss-Jordan
            </h2>
            <p className="text-gray-400 text-sm">
              Resolução de sistemas de equações lineares com escalonamento completo.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
