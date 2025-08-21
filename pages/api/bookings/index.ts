import type { NextApiRequest, NextApiResponse } from 'next'
import { createBooking, bookings } from '../_store'
export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method === 'POST'){
    const b = createBooking(req.body || {})
    return res.status(200).json({ ok:true, booking: b })
  }
  // GET list
  return res.status(200).json({ bookings })
}
