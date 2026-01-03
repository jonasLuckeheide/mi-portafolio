// src/types/project.ts
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  imageUrl?: string; // Opcional
}