import { Instagram, Facebook, Twitter } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="mt-20 border-t bg-white py-10 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3">
        <div><h3 className="font-bold text-brand-600">Tamil Tiffin Co.</h3><p className="text-sm text-slate-500">Payments secured by Stripe.</p></div>
        <div className="flex gap-4 text-sm"> <Link href="/menu">Menu</Link> <Link href="/checkout">Pricing</Link> <Link href="/dashboard">Dashboard</Link></div>
        <div className="flex gap-3"><Instagram className="h-4 w-4" /><Facebook className="h-4 w-4" /><Twitter className="h-4 w-4" /></div>
      </div>
    </footer>
  )
}
