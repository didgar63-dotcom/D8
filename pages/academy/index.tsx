import { useState } from 'react'
import Layout from '../../components/Layout'
export default function Academy(){
  const [name,setName]=useState('') 
  async function enroll(){ await fetch('/api/academy/enroll',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name})}); alert('ثبت نام انجام شد (دمو)') }
  return (
    <Layout>
      <h2 className="text-xl font-bold mb-3">آکادمی — تربیت تکنسین</h2>
      <div className="card max-w-lg mx-auto">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="نام" className="w-full p-2 rounded mb-3" />
        <button onClick={enroll} className="btn">ثبت‌نام دوره</button>
      </div>
    </Layout>
  )
}
