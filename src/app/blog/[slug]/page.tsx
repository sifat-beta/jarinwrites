import { prisma } from '@/lib/prisma'
export default async function PostPage({ params }: { params: { slug: string }}){
  const post = await prisma.post.findUnique({ where: { slug: params.slug } })
  if (!post || post.status !== 'PUBLISHED') return <div className="container py-16">Not found.</div>
  return (
    <article className="container py-16 prose max-w-3xl">
      <h1 className="font-heading text-4xl mb-2">{post.title}</h1>
      {post.excerpt && <p className="text-muted">{post.excerpt}</p>}
      <div className="mt-6 whitespace-pre-wrap">{post.content}</div>
    </article>
  )
}
