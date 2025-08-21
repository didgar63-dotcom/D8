import type { NextApiRequest, NextApiResponse } from 'next'
import { v4 as uuidv4 } from 'uuid'
const techs = globalThis.__didgar_techs ||= []
export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method==='GET') return res.json({ techs })
  if(req.method==='POST'){ const t = { id: uuidv4(), ...req.body, rating:4.8, available:true }; techs.push(t); return res.json({ ok:true, tech:t }) }
  return res.status(405).end()
}
