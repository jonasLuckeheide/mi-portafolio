// src/services/projectService.ts
import { PROJECTS_DATA } from "@/data/projects";
import { Project } from "@/types/project";

// Simula una llamada asíncrona a la base de datos (promesa)
export const getAllProjects = async (): Promise<Project[]> => {
  // En el futuro, aquí pondrías: return await prisma.project.findMany()
  return PROJECTS_DATA;
};

export const getProjectById = async (id: string): Promise<Project | undefined> => {
  // En el futuro: return await prisma.project.findUnique({ where: { id } })
  return PROJECTS_DATA.find(project => project.id === id);
};