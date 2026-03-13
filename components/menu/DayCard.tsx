import { BedSingle, Sun, Moon } from 'lucide-react'
import { DayMenu, mealMap } from '@/lib/data/meals'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MealBadge } from '@/components/menu/MealBadge'
import { CustomizeDialog } from '@/components/menu/CustomizeDialog'

export function DayCard({ day }: { day: DayMenu }) {
  const b = mealMap[day.breakfast]
  const l = mealMap[day.lunch]
  const d = mealMap[day.dinner]

  return (
    <Card className="transition hover:scale-[1.02] hover:shadow-lg">
      <CardHeader><CardTitle>Day {day.day} · {day.date}</CardTitle></CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p className="flex items-center gap-2"><BedSingle className="h-4 w-4" /> {b?.name} <MealBadge type={b.type} /></p>
        <p className="flex items-center gap-2"><Sun className="h-4 w-4" /> {l?.name} <MealBadge type={l.type} /></p>
        <p className="flex items-center gap-2"><Moon className="h-4 w-4" /> {d?.name} <MealBadge type={d.type} /></p>
        <CustomizeDialog day={day}><Button className="w-full">Customize</Button></CustomizeDialog>
      </CardContent>
    </Card>
  )
}
