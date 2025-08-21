import type { NextApiRequest, NextApiResponse } from 'next'
import jwt from 'jsonwebtoken'
// demo users store reference
const users = globalThis.__didgar_users ||= []
const SECRET = process.env.JWT_SECRET || 'dev-secret'

export default function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end()
  const { email } = req.body || {}
  if(!email) return res.status(400).json({ message:'email required' })
  const user = users.find(u=>u.email===email)
  if(!user) return res.status(404).json({ message:'user not found in demo' })
  // issue token (demo) - in production use secure flow
  const token = jwt.sign({ sub: user.id, role: user.role, email: user.email }, SECRET, { expiresIn: '7d' })
  res.setHeader('Set-Cookie', `didgar_token=${token}; HttpOnly; Path=/; Max-Age=${60*60*24*7}`)
  return res.json({ message:'logged in (demo)', token })
}
