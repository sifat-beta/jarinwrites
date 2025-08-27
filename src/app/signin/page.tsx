'use client'
import { signIn } from 'next-auth/react'
import { useState } from 'react'

export default function SignIn(){
  const [email, setEmail] = useState('sifatsid@gmail.com')
  const [password, setPassword] = useState('')
  const onSubmit = async (e:any)=>{
    e.preventDefault()
    const res = await signIn('credentials', { redirect: true, callbackUrl: '/dashboard', email, password })
    return res
  }
  return (
    <div className="container py-16">
      <h1 className="font-heading text-3xl mb-4">Sign in</h1>
      <form onSubmit={onSubmit} className="grid gap-3 max-w-md">
        <input className="border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn-primary w-fit" type="submit">Sign in</button>
      </form>
      <p className="text-sm text-muted mt-4">Use the admin email from your .env and the ADMIN_PASSWORD you set in Vercel.</p>
    </div>
  )
}
