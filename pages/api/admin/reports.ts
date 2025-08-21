import type { NextApiRequest, NextApiResponse } from 'next'
import { bookings } from '../_store'
export default function handler(req: NextApiRequest, res: NextApiResponse){
  const total = bookings.length
  const revenue = bookings.reduce((s,b)=>s+(b.price||0),0)
  return res.json({ total, revenue })
}
