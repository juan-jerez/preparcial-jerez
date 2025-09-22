"use client";

import { useAutores } from "../../context/AutoresContext";
import Link from "next/link";
import CartaAutor from "../components/CartaAutor";

export default function Autores() {
  const { autores } = useAutores();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 pb-1">Autores</h1>

      <div className="mb-6">
        <Link href="/autores/crear">
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
            Crear Nuevo Autor
          </button>
        </Link>
      </div>

      <div className="container items-center w-full mx-auto pt-10">
        <div className="grid grid-cols-4 gap-10 flex justify-center">
          {autores.map((autor) => (
            <div key={autor.id}>
              <CartaAutor
                nombre={autor.name}
                foto={autor.image}
                id={autor.id}
                fechaNacimiento={autor.birthDate}
                descripcion={autor.description}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}