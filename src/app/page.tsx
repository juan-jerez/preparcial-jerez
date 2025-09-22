"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      {/* Botón que dirige a la página de autores */}
      <Link href="/autores">
        <button style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}>
          Ir a Autores
        </button>
      </Link>

      {/* Contenido principal */}
      <section style={{ marginTop: "50px" }}>
        <h1>Bienvenido a la Página Principal</h1>
        <p>Explora las diferentes secciones de nuestro sitio.</p>
      </section>
    </div>
  );
}
