import useSWR from 'swr'
import Layout from '../components/Layout'
import BookingCard from '../components/BookingCard'
const fetcher = (url:string)=>fetch(url).then(r=>r.json())

export default function Dashboard(){
  const { data } = useSWR('/api/bookings', fetcher, { refreshInterval: 5000 })
  const bookings = data?.bookings || []
  return (
    <Layout>
      <h2 className="text-xl font-bold mb-4">داشبورد</h2>
      <div className="grid gap-3">{bookings.map((b:any)=>(<BookingCard key={b.id} b={b} />))}</div>
    </Layout>
  )
}
