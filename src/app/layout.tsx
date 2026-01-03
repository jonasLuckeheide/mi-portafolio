import type { Metadata } from "next";
import "./globals.css";
// Importamos los componentes estructurales
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Portafolio | JonasDev",
  description: "Portafolio de Analista Programador Universitario",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      {/* Clases del body:
         - min-h-screen: Asegura que el body mida al menos el 100% de la pantalla.
         - flex flex-col: Organiza los hijos (nav, main, footer) en columna.
      */}
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        
        {/* 1. Header Fijo */}
        <Navbar />
        
        {/* 2. Contenido Principal Dinámico 
            - flex-1: Hace que este div se estire para ocupar todo el espacio sobrante.
            - w-full: Ancho total.
        */}
        <main className="flex-1 w-full">
          {children}
        </main>

        {/* 3. Footer Fijo al final del flujo */}
        <Footer />
        
      </body>
    </html>
  );
}