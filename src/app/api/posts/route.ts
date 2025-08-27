import { prisma } from '@/lib/prisma'
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function POST(req: Request){
  const session = await getServerSession(authOptions as any)
  if (!session) return new Response('Unauthorized', { status: 401 })
  const body = await req.json()
  const post = await prisma.post.create({
    data: {
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt,
      content: body.content,
      status: 'DRAFT'
    }
  })
  return new Response(JSON.stringify(post), { status: 201 })
}
