import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'

const reviews = [
  ['Priya', 'Unavu romba nalla irukku, every day feels home-cooked!'],
  ['Arun', 'Customization options are super useful for my work schedule.'],
  ['Meena', 'Premium plan is worth it for non-veg weekends.'],
]

export function TestimonialsSection() {
  return <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 md:grid-cols-3">{reviews.map(([name, text]) => <Card key={name}><CardContent className="pt-6"><div className="mb-3 flex items-center gap-3"><Avatar><AvatarFallback>{name[0]}</AvatarFallback></Avatar><p className="font-medium">{name}</p></div><p className="text-sm">★★★★★</p><p className="text-sm text-slate-600 dark:text-slate-300">{text}</p></CardContent></Card>)}</section>
}
