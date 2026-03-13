'use client'

import Link from 'next/link'
import { Menu, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

const links = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/checkout', label: 'Checkout' },
  { href: '/dashboard', label: 'Dashboard' },
]

export function Navbar() {
  const { setTheme, theme } = useTheme()
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <Link href="/" className="text-lg font-bold text-brand-600">Tamil Tiffin Co.</Link>
        <nav className="hidden gap-6 md:flex">{links.map((link) => <Link key={link.href} href={link.href} className="text-sm hover:text-brand-600">{link.label}</Link>)}</nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</Button>
          <Button asChild className="hidden md:inline-flex"><Link href="/checkout">Subscribe</Link></Button>
          <Sheet>
            <SheetTrigger asChild className="md:hidden"><Button variant="outline" size="icon"><Menu className="h-4 w-4" /></Button></SheetTrigger>
            <SheetContent>
              <div className="mt-8 flex flex-col gap-3">{links.map((link) => <Link key={link.href} href={link.href} className="rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800">{link.label}</Link>)}</div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
