export default function BookingCard({b}:{b:any}){
  return (
    <div className="card">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm text-gray-500">#{b.id?.slice(0,8)}</div>
          <div className="font-bold">{b.intent}</div>
          <div className="text-sm text-gray-600">{b.text}</div>
        </div>
        <div className="text-right">
          <div className="text-sm">قیمت: {b.price?.toLocaleString?.('fa-IR') || b.price}</div>
          <div className="text-xs text-gray-500">وضعیت: {b.status}</div>
        </div>
      </div>
    </div>
  )
}
