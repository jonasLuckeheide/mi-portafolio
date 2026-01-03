// src/data/projects.ts
import { Project } from "@/types/project";

export const PROJECTS_DATA: Project[] = [
  {
    // CAMBIO AQUÍ: El ID debe coincidir con lo que pones en la URL
    id: "sistema-encuestas", 
    title: "Sistema de Gestión de Encuestas",
    description: "...",
    tags: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL"],
    imageUrl: "/encuestas.jpg",
    link: "/proyectos/sistema-encuestas"
  },

];