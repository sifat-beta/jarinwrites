import Link from 'next/link'
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export default async function DashboardLayout({ children }: { children: React.ReactNode }){
  const session = await getServerSession(authOptions as any)
  if (!session) return <div className="container py-16">Please sign in.</div>
  const role = (session.user as any)?.role
  if (role !== 'ADMIN') return <div className="container py-16">Access denied.</div>
  return (
    <div className="container py-10">
      <nav className="flex gap-4 mb-6">
        <Link href="/dashboard">Overview</Link>
        <Link href="/dashboard/posts">Posts</Link>
        <Link href="/dashboard/projects">Projects</Link>
        <Link href="/dashboard/settings">Settings</Link>
      </nav>
      {children}
    </div>
  )
}
