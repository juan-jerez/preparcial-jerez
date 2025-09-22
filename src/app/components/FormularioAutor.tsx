"use client";

import { useState } from "react";

interface FormularioAutorProps {
  initialData?: {
    name: string;
    birthDate: string;
    description: string;
    image: string;
  };
  onSubmit: (data: {
    name: string;
    birthDate: string;
    description: string;
    image: string;
  }) => void;
}

export default function FormularioAutor({
  initialData,
  onSubmit,
}: FormularioAutorProps) {
  const [formData, setFormData] = useState(
    initialData || {
      name: "",
      birthDate: "",
      description: "",
      image: "",
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <div style={{ marginBottom: "10px" }}>
        <label>Nombre:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label>Fecha de Nacimiento:</label>
        <input
          type="date"
          name="birthDate"
          value={formData.birthDate}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label>Descripción:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label>URL de la Imagen:</label>
        <input
          type="url"
          name="image"
          value={formData.image}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      <button type="submit" style={{ padding: "10px 20px", cursor: "pointer" }}>
        Guardar
      </button>
    </form>
  );
}