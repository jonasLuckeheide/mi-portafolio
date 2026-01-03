import { ProjectCard } from "@/components/ui/ProjectCard";
import { getAllProjects } from "@/services/projectService";
import Link from "next/link";
import Image from "next/image"; // Asegúrate de importar esto si usas imágenes

export default async function Home() {
  const projects = await getAllProjects();

  return (
    // CAMBIO 1: Fondo con el "brillo" (hero-glow)
    <div className="space-y-24 pb-12 bg-canvas">
      
      {/* --- SECCIÓN HERO NUEVA (Estilo Stripe) --- */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-hero-glow">
        
        <div className="relative z-10 text-center space-y-8 max-w-4xl mx-auto px-4">
          
          {/* Badge (Etiqueta flotante) */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-semibold border border-primary-100 mb-4 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Disponible para nuevos proyectos
          </div>

          {/* Título con Gradiente */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Desarrollo Web con <br/>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary-500 to-purple-600">
              Estándares de Ingeniería
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Analista Programador Universitario. Transformo ideas complejas en software escalable usando 
            <span className="font-semibold text-primary-600"> Python</span> y 
            <span className="font-semibold text-primary-600"> Next.js</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
            {/* Botón Primario VIOLETA */}
            <Link 
              href="/contacto" 
              className="px-8 py-4 bg-primary-600 text-white font-bold rounded-full hover:bg-primary-700 transition-all shadow-lg hover:shadow-glow transform hover:-translate-y-1"
            >
              Iniciar Conversación
            </Link>
            
            {/* Botón Secundario */}
            <Link 
              href="#proyectos" 
              className="px-8 py-4 bg-white text-slate-700 font-bold rounded-full border border-slate-200 hover:border-primary-200 hover:text-primary-700 transition-all shadow-sm hover:shadow-md"
            >
              Explorar Portafolio
            </Link>
          </div>
        </div>

        {/* Efecto de luz de fondo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary-500/10 blur-3xl rounded-full pointer-events-none -z-0"></div>

      </section>

      {/* --- SECCIÓN PROYECTOS --- */}
      <section id="proyectos" className="container mx-auto px-4 scroll-mt-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-slate-200 pb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Proyectos Destacados</h2>
            <p className="text-slate-500 mt-2">Ingeniería de software aplicada al mundo real.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard 
              key={project.id}
              title={project.title}
              description={project.description}
              tags={project.tags}
              link={project.link}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>
      </section>

    </div>
  );
}