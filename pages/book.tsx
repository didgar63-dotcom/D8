import { useState } from 'react'
import Layout from '../components/Layout'
export default function Book(){
  const [text,setText]=useState('کولر گازی باد خنک نمیکند')
  const [resp,setResp]=useState(null)
  async function submit(){
    const r = await fetch('/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})})
    setResp(await r.json())
  }
  return (
    <Layout>
      <div className="card max-w-2xl mx-auto">
        <h2 className="text-xl font-bold mb-3">درخواست سرویس</h2>
        <textarea value={text} onChange={e=>setText(e.target.value)} rows={5} className="w-full p-2 rounded mb-3" />
        <div className="flex gap-3"><button onClick={submit} className="btn">ثبت و برآورد</button></div>
        {resp && <pre className="mt-4">{JSON.stringify(resp,null,2)}</pre>}
      </div>
    </Layout>
  )
}
