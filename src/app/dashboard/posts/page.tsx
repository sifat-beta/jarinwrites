'use client'
import { useState } from 'react'
import { slugify } from '@/lib/slug'

export default function Posts(){
  const [form, setForm] = useState({ title: '', excerpt: '', content: '' })
  const submit = async (e: any) => {
    e.preventDefault()
    const slug = slugify(form.title)
    await fetch('/api/posts', { method: 'POST', body: JSON.stringify({ ...form, slug }) })
    location.reload()
  }
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl">Posts</h1>
      <form onSubmit={submit} className="grid gap-3 max-w-xl">
        <input className="border p-2 rounded" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
        <textarea className="border p-2 rounded" placeholder="Excerpt" value={form.excerpt} onChange={e=>setForm({...form,excerpt:e.target.value})} />
        <textarea className="border p-2 rounded h-40" placeholder="Content (markdown)" value={form.content} onChange={e=>setForm({...form,content:e.target.value})} />
        <button className="btn-primary w-fit" type="submit">Create Draft</button>
      </form>
    </div>
  )
}
