import type { NextApiRequest, NextApiResponse } from 'next'
const enrolls = globalThis.__didgar_enrolls ||= []
export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method !== 'POST') return res.status(405).end()
  const { name } = req.body || {}
  if(!name) return res.status(400).json({ error:'name required' })
  const id = 'E' + (enrolls.length+1).toString().padStart(4,'0')
  enrolls.push({ id, name, status:'enrolled', created_at: new Date().toISOString() })
  return res.json({ ok:true, enrollee:{ id, name } })
}
