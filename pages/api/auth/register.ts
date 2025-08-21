import type { NextApiRequest, NextApiResponse } from 'next'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'

// Simple in-memory users store (demo). Replace with DB in production.
const users = globalThis.__didgar_users ||= []

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method !== 'POST') return res.status(405).end()
  const { email, name, role='customer' } = req.body || {}
  if(!email || !name) return res.status(400).json({ message:'email and name required' })
  const exists = users.find(u=>u.email===email)
  if(exists) return res.status(200).json({ message:'user exists (demo)' })
  const id = uuidv4()
  const user = { id, email, name, role, password: bcrypt.hashSync('demo123',10), created_at: new Date().toISOString() }
  users.push(user)
  return res.json({ message:'registered (demo)', user:{ id, email, name, role } })
}
