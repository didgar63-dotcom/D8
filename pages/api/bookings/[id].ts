import type { NextApiRequest, NextApiResponse } from 'next'
import { bookings } from '../_store'
export default function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query || {}
  const b = bookings.find(x=>x.id===id)
  if(!b) return res.status(404).json({ error:'not found' })
  return res.json({ booking: b })
}
