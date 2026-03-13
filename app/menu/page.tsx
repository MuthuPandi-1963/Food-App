'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useMenuQuery } from '@/hooks/useMenu'
import { MenuCalendar } from '@/components/menu/MenuCalendar'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'

export default function MenuPage() {
  const { data = [] } = useMenuQuery()
  const [tab, setTab] = useState('all')
  const filtered = useMemo(() => {
    if (tab === 'all') return data
    const ranges: Record<string, [number, number]> = { week1: [1, 7], week2: [8, 14], week3: [15, 21], week4: [22, 30] }
    const [start, end] = ranges[tab]
    return data.filter((d) => d.day >= start && d.day <= end)
  }, [data, tab])

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <div className="sticky top-16 z-30 mb-6 flex items-center justify-between rounded-xl border bg-white/90 p-4 backdrop-blur dark:bg-slate-900/90"><h1 className="text-xl font-bold">Tamil Nadu Menu — 30 Days</h1><Button asChild><Link href="/checkout">Subscribe Now</Link></Button></div>
      <Tabs value={tab} onValueChange={setTab}><TabsList><TabsTrigger value="all">All</TabsTrigger><TabsTrigger value="week1">This Week</TabsTrigger><TabsTrigger value="week2">Next Week</TabsTrigger><TabsTrigger value="week3">Week 3</TabsTrigger><TabsTrigger value="week4">Week 4</TabsTrigger></TabsList></Tabs>
      <div className="my-4 flex gap-4 text-sm"><span>🟢 Veg</span><span>🔴 Non-veg</span></div>
      <MenuCalendar days={filtered} />
    </main>
  )
}
