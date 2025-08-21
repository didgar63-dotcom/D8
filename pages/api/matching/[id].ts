import type { NextApiRequest, NextApiResponse } from 'next'
import { bookings } from '../_store'
// Very simple rule-based matching (demo). Replace with ML matching in prod.
export default function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query || {}
  const b = bookings.find(x=>x.id===id)
  if(!b) return res.status(404).json({ error:'not found' })
  // dummy candidates
  const candidates = [
    { id:'tech1', name:'تکنسین خوب', rating:4.9, skills:[b.intent], city: b.location.city },
    { id:'tech2', name:'تکنسین سریع', rating:4.7, skills:[b.intent], city: b.location.city }
  ]
  return res.json({ booking_id: id, candidates })
}
