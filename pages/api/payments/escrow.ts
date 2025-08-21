import type { NextApiRequest, NextApiResponse } from 'next'
// Escrow simulation (demo). In production integrate with Stripe Connect or PSP's escrow flows.
const escrows = globalThis.__didgar_escrows ||= []
export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method==='POST'){
    const { booking_id, amount } = req.body || {}
    if(!booking_id || !amount) return res.status(400).json({ error:'booking_id and amount required' })
    const id = 'ESC' + (escrows.length+1).toString().padStart(6,'0')
    escrows.push({ id, booking_id, amount, status:'held', created_at: new Date().toISOString() })
    return res.json({ ok:true, escrow_id: id })
  }
  return res.json({ escrows })
}
