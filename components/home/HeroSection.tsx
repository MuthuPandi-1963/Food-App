'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const images = [
  'https://images.unsplash.com/photo-1694849789954-3255d4fca123',
  'https://images.unsplash.com/photo-1668236543090-82eba5ee5976',
  'https://images.unsplash.com/photo-1653396988146-937d8bfec4f0',
  'https://images.unsplash.com/photo-1563379091339-03246963d96c',
  'https://images.unsplash.com/photo-1631452180539-96aca7d48617',
  'https://images.unsplash.com/photo-1701579231349-d7459c40919d',
]

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100">Taste of Tamil Nadu, Delivered Every Day</h1>
        <p className="mt-4 text-slate-600">30-day rotating menu with authentic home-style meals.</p>
        <Button className="mt-6" asChild><Link href="/checkout?plan=premium">Start Your Month — ₹2,499</Link></Button>
      </motion.div>
      <div className="grid grid-cols-3 gap-2">{images.map((src, i) => <Image key={i} src={src} alt="Food" width={240} height={200} className="h-28 w-full rounded-lg object-cover" />)}</div>
    </section>
  )
}
