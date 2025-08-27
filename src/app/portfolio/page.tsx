import Link from 'next/link'
import { prisma } from '@/lib/prisma'
export default async function Portfolio(){
  const items = await prisma.project.findMany({ orderBy: { createdAt: 'desc' } })
  return (
    <div className="container py-16 space-y-6">
      <h1 className="font-heading text-4xl">Portfolio</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {items.map(p => (
          <Link key={p.id} href={`/portfolio/${p.slug}`} className="card">
            <h3 className="font-heading text-xl">{p.title}</h3>
            <p className="text-sm text-muted mt-2">{p.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
