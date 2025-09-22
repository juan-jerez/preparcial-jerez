"use client";

import { useRouter } from "next/navigation";
import { useAutores } from "../../../context/AutoresContext";
import FormularioAutor from "../../components/FormularioAutor";

export default function CrearAutor() {
  const { agregarAutor } = useAutores();
  const router = useRouter();

  const handleSubmit = (data: {
    name: string;
    birthDate: string;
    description: string;
    image: string;
  }) => {
    agregarAutor(data);
    router.push("/autores");
  };

  return (
    <div>
      <h1>Crear Autor</h1>
      <FormularioAutor onSubmit={handleSubmit} />
    </div>
  );
}