import Link from 'next/link';

export const Navbar = () => {
  return (
    // nav: etiqueta semántica.
    // sticky top-0: se queda pegado arriba al hacer scroll.
    // z-50: se asegura que esté por encima de otros elementos.
    <nav className="sticky top-0 z-50 bg-slate-900 text-white shadow-lg backdrop-blur-sm bg-opacity-95">
      <div className="container mx-auto px-4 h-16 flex justify-between items-center">
        
        {/* LOGO */}
        <Link href="/" className="text-xl font-bold tracking-tight hover:text-blue-400 transition-colors">
          &lt;JonasDev /&gt;
        </Link>

        {/* NAVEGACIÓN DESKTOP */}
        <div className="hidden md:flex gap-8 font-medium">
          <Link href="/" className="hover:text-blue-400 transition-colors">Inicio</Link>
          <Link href="/proyectos" className="hover:text-blue-400 transition-colors">Proyectos</Link>
          <Link href="/sobre-mi" className="hover:text-blue-400 transition-colors">Sobre Mí</Link>
        </div>

        {/* BOTÓN DE CONTACTO (Destacado) */}
        <Link 
          href="/contacto" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all"
        >
          Contáctame
        </Link>

      </div>
    </nav>
  );
};