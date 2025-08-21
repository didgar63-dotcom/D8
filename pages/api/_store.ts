import { v4 as uuidv4 } from 'uuid'
export type Booking = {
  id: string, customer_id: string, text: string, intent: string, location: { city: string },
  preferred_time: string, status: string, price: number, escrow_status: string, created_at: string
}
export type BookingInput = { customer_id?: string, text?: string, location?: { city: string }, preferred_time?: string }

export const bookings: Booking[] = globalThis.__didgar_bookings ||= []

export function inferIntent(text = ''){
  const t = (text||'').toLowerCase()
  if(t.includes('کولر')||t.includes('ac')) return { intent:'ac_repair', base:700000 }
  if(t.includes('پکیج')) return { intent:'boiler_repair', base:800000 }
  if(t.includes('برق')) return { intent:'electrician', base:500000 }
  return { intent:'general', base:450000 }
}

export function createBooking({ customer_id='anon', text='', location={city:'تهران'}, preferred_time='هر زمان' }: BookingInput = {}){
  const { intent, base } = inferIntent(text)
  const id = uuidv4()
  const b: Booking = { id, customer_id, text, intent, location, preferred_time, status:'requested', price: base, escrow_status:'pending', created_at: new Date().toISOString() }
  bookings.unshift(b)
  return b
}
