import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
export default function Layout({children}:{children:React.ReactNode}){
  return (
    <div>
      <header className="header py-4 shadow-sm">
        <div className="container flex items-center justify-between">
          <Link href="/"><span className="font-extrabold text-xl">دیدگر — Enterprise</span></Link>
          <nav className="flex items-center gap-4">
            <Link href="/book" className="text-sm">رزرو</Link>
            <Link href="/academy" className="text-sm">آکادمی</Link>
            <Link href="/dashboard" className="text-sm">داشبورد</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="container py-8">{children}</main>
      <footer className="text-center py-6 text-sm text-gray-500">© {new Date().getFullYear()} دیدگر — همه حقوق محفوظ است</footer>
    </div>
  )
}
