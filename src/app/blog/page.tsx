import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function Blog(){
  const posts = await prisma.post.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { publishedAt: 'desc' },
    take: 20
  })
  return (
    <div className="container py-16 space-y-6">
      <h1 className="font-heading text-4xl">Blog</h1>
      <ul className="grid gap-4">
        {posts.map(p => (
          <li key={p.id} className="card">
            <Link href={`/blog/${p.slug}`} className="font-heading text-xl">{p.title}</Link>
            {p.excerpt && <p className="text-sm text-muted mt-2">{p.excerpt}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}
