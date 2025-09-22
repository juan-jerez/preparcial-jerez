"use client";

import { useRouter, useParams } from "next/navigation";
import { useAutores } from "../../../../context/AutoresContext";
import FormularioAutor from "../../../components/FormularioAutor";

export default function EditarAutor() {
  const { autores, actualizarAutor } = useAutores();
  const router = useRouter();
  const params = useParams();

  // Obtener el ID del autor desde los parámetros
  const autorId = typeof params.Id === "string" ? parseInt(params.Id, 10) : NaN;

  // Validar el ID
  if (isNaN(autorId)) {
    return <div>ID del autor no es válido</div>;
  }

  // Buscar el autor correspondiente
  const autor = autores.find((a) => a.id === autorId);

  if (!autor) {
    return <div>Autor no encontrado</div>;
  }

  const handleSubmit = (data: {
    name: string;
    birthDate: string;
    description: string;
    image: string;
  }) => {
    // Actualizar la información del autor
    actualizarAutor(autorId, data);
    router.push("/autores"); // Redirigir a la página de autores
  };

  return (
    <div>
      <h1>Editar Autor</h1>
      <FormularioAutor
        initialData={{
          name: autor.name,
          birthDate: autor.birthDate,
          description: autor.description,
          image: autor.image,
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}