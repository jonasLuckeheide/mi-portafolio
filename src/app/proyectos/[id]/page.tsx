import { getProjectById } from "@/services/projectService";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  // En Next.js 15, params es una Promesa
  params: Promise<{ id: string }>; 
}

export default async function ProjectDetail({ params }: Props) {
  // 1. AWAIT obligatorio antes de usar params
  const resolvedParams = await params; 
  const { id } = resolvedParams;

  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }
  
  // ... resto del return igual ...
  return (
      // ... tu jsx
      <div>
        <h1>{project.title}</h1>
      </div>
  )
}