'use client'

import { DayMenu } from '@/lib/data/meals'
import { DayCard } from '@/components/menu/DayCard'

export function MenuCalendar({ days }: { days: DayMenu[] }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{days.map((day) => <DayCard key={day.day} day={day} />)}</div>
}
