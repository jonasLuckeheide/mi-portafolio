import Link from 'next/link';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link: string;
  imageUrl?: string; // Opcional: si no viene, muestra el gradiente
}

export const ProjectCard = ({ title, description, tags, link, imageUrl }: ProjectCardProps) => {
  return (
    <article className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
      
      {/* 1. ZONA DE IMAGEN */}
      <div className="h-48 relative bg-slate-200 overflow-hidden">
        {imageUrl ? (
          <Image 
            src={imageUrl}
            alt={`Imagen del proyecto ${title}`}
            fill // Ocupa todo el contenedor padre (h-48)
            className="object-cover group-hover:scale-105 transition-transform duration-500" // Efecto Zoom suave
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Optimización de carga
          />
        ) : (
          // Fallback: Gradiente si no hay imagen
          <div className="h-full w-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white">
            <span className="font-bold text-lg opacity-80">Vista Previa</span>
          </div>
        )}
      </div>

      {/* 2. ZONA DE CONTENIDO */}
      <div className="p-6 flex flex-col flex-grow">
        
        {/* Título (line-clamp-1 asegura que sea solo 1 línea) */}
        <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-1" title={title}>
          {title}
        </h3>
        
        {/* Descripción (line-clamp-3 asegura máximo 3 líneas) */}
        <p className="text-slate-600 mb-4 flex-grow text-sm leading-relaxed line-clamp-3">
          {description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span key={tag} className="bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-slate-200">
              {tag}
            </span>
          ))}
        </div>

        {/* Botón de Acción */}
        <Link 
          href={link}
          className="w-full block text-center bg-slate-900 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition-colors mt-auto"
        >
          Ver Proyecto
        </Link>
      </div>
    </article>
  );
};