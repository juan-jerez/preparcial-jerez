"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface Autor {
  id: number;
  name: string;
  birthDate: string;
  description: string;
  image: string;
}

interface AutoresContextProps {
  autores: Autor[];
  agregarAutor: (nuevoAutor: Omit<Autor, "id">) => void;
  actualizarAutor: (id: number, datosActualizados: Partial<Autor>) => void;
  eliminarAutor: (id: number) => void; 
}

const AutoresContext = createContext<AutoresContextProps | undefined>(undefined);

export const AutoresProvider = ({ children }: { children: React.ReactNode }) => {
  const [autores, setAutores] = useState<Autor[]>([]);

  // Función para agregar un nuevo autor
  const agregarAutor = (nuevoAutor: Omit<Autor, "id">) => {
    const nuevoId = autores.length > 0 ? autores[autores.length - 1].id + 1 : 1;
    setAutores([...autores, { ...nuevoAutor, id: nuevoId }]);
  };

  // Función para actualizar un autor existente
  const actualizarAutor = (id: number, datosActualizados: Partial<Autor>) => {
    setAutores((prevAutores) =>
      prevAutores.map((autor) =>
        autor.id === id ? { ...autor, ...datosActualizados } : autor
      )
    );
  };
  //Función para eliminar un autor
  const eliminarAutor = (id: number) => {
    setAutores((prevAutores) => prevAutores.filter((autor) => autor.id !== id));
  };

  // Cargar autores desde la API al inicializar el contexto
  useEffect(() => {
    const cargarAutores = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8080/api/authors");
        if (response.ok) {
          const data = await response.json();
          setAutores(data); // Establecer los autores iniciales
        } else {
          console.error("Error al cargar los autores desde la API");
        }
      } catch (error) {
        console.error("Error al conectar con la API:", error);
      }
    };

    cargarAutores();
  }, []);

  return (
    <AutoresContext.Provider value={{ autores, agregarAutor, actualizarAutor, eliminarAutor }}>
      {children}
    </AutoresContext.Provider>
  );
};

export const useAutores = () => {
  const context = useContext(AutoresContext);
  if (!context) {
    throw new Error("useAutores debe usarse dentro de un AutoresProvider");
  }
  return context;
};