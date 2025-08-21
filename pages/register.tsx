import { useState } from 'react'
import Layout from '../components/Layout'
export default function Register(){
  const [role, setRole] = useState('customer')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  async function submit(){
    const r = await fetch('/api/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,name,role})})
    alert((await r.json()).message)
  }
  return (
    <Layout>
      <div className="card max-w-md mx-auto">
        <h2 className="text-xl font-bold mb-3">ثبت نام</h2>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="نام" className="w-full p-2 rounded mb-2" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="ایمیل" className="w-full p-2 rounded mb-2" />
        <select value={role} onChange={e=>setRole(e.target.value)} className="w-full p-2 rounded mb-3">
          <option value="customer">مشتری</option>
          <option value="technician">تکنسین</option>
        </select>
        <button onClick={submit} className="btn">ثبت نام</button>
      </div>
    </Layout>
  )
}
