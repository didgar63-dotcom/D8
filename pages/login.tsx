import { useState } from 'react'
import Layout from '../components/Layout'
export default function Login(){
  const [email,setEmail]=useState('')
  async function submit(){
    const r = await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})})
    const j=await r.json(); alert(j.message || JSON.stringify(j))
  }
  return (
    <Layout>
      <div className="card max-w-md mx-auto">
        <h2 className="text-xl font-bold mb-3">ورود (OTP demo)</h2>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="ایمیل" className="w-full p-2 rounded mb-3" />
        <button onClick={submit} className="btn">ارسال کد</button>
      </div>
    </Layout>
  )
}
