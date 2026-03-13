import { dayMenus, mealMap } from '@/lib/data/meals'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function MenuPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h2 className="mb-4 text-2xl font-bold">Sample 7-Day Preview</h2>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {dayMenus.slice(0, 7).map((day) => (
          <Card key={day.day} className="min-w-72">
            <CardHeader><CardTitle>Day {day.day}</CardTitle></CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p>{mealMap[day.breakfast]?.name}</p><p>{mealMap[day.lunch]?.name}</p><p>{mealMap[day.dinner]?.name}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
