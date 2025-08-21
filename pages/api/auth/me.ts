import type { NextApiRequest, NextApiResponse } from 'next'
import jwt from 'jsonwebtoken'
const SECRET = process.env.JWT_SECRET || 'dev-secret'
export default function handler(req: NextApiRequest, res: NextApiResponse){
  const token = req.cookies?.didgar_token || ''
  if(!token) return res.status(200).json({ user: null })
  try{
    const data = jwt.verify(token, SECRET)
    return res.json({ user: data })
  }catch(e){ return res.status(200).json({ user: null }) }
}
