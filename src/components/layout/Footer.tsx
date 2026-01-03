export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Copyright */}
        <div className="text-sm">
          © {new Date().getFullYear()} JonasDev. Casi todos los derechos reservados.
        </div>

        {/* Redes (Simuladas por ahora con texto) */}
        <div className="flex gap-6 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Email</a>
        </div>
        
      </div>
    </footer>
  );
};