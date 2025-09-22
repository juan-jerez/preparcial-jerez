import Link from "next/link";
import Image from "next/image";
import { useAutores } from "@/context/AutoresContext";

interface cartaAutor {
  nombre: string;
  foto: string;
  id: number;
  fechaNacimiento: string;
  descripcion: string;
}


const CartaAutor = ({ nombre, foto, id, fechaNacimiento, descripcion}: cartaAutor) => {
const { eliminarAutor } = useAutores();
  return (
    <div className="xl:px-0 px-5 rounded-lg justify-center w-full mb-6">
      <div className="p-4 border border-gray-300 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">{nombre}</h2>
        <Image
          src={foto}
          alt={nombre}
          className="rounded-lg w-full h-85 rounded-xl mb-2"
          width={200}
          height={200}
        />
        <h3 className="text-sm text-gray-600">Fecha de nacimiento: {fechaNacimiento}</h3>
        <h3 className="text-sm text-gray-600">{descripcion}</h3>
        <div className="flex flex-col gap-2 mt-4">
          <Link href={`/autores/${id}/edit`}>
            <button className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
              Modificar Autor
            </button>
          </Link>
          <button
            onClick={() => eliminarAutor(id)} 
            className="w-full px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Eliminar Autor
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartaAutor;