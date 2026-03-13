import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { dayMenus, mealMap } from '@/lib/data/meals'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const weekMeals = dayMenus.slice(0, 7)
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <Card>
        <CardHeader><CardTitle>Active Subscription</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm"><p>Premium plan · 18 days remaining</p><Progress value={40} /><div className="flex gap-2"><Button variant="outline">Pause Subscription</Button><Button variant="outline">Cancel</Button></div></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>This Week's Meals</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm">{weekMeals.map((d) => <p key={d.day}>Day {d.day}: {mealMap[d.breakfast].name} · {mealMap[d.lunch].name} · {mealMap[d.dinner].name}</p>)}</CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Customization History & Next Delivery</CardTitle></CardHeader>
        <CardContent className="text-sm">Last update: Day 14 swapped lunch to Bisi Bele Bath. Next delivery tomorrow 6:30 AM.</CardContent>
      </Card>
    </main>
  )
}
