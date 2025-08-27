import { prisma } from '@/lib/prisma'
export default async function ProjectPage({ params }: { params: { slug: string }}){
  const project = await prisma.project.findUnique({ where: { slug: params.slug } })
  if (!project) return <div className="container py-16">Not found.</div>
  return (
    <article className="container py-16 max-w-3xl space-y-4">
      <h1 className="font-heading text-4xl">{project.title}</h1>
      <p className="text-muted">Client: {project.client} · {project.year} · {project.role}</p>
      <p>{project.content}</p>
      <p className="text-xs text-muted">Case study inspired by public examples; metrics are illustrative.</p>
    </article>
  )
}
