import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const plans = [
  { id: 'basic', name: 'Basic', price: '₹1,999/mo', desc: 'Veg only' },
  { id: 'premium', name: 'Premium', price: '₹2,499/mo', desc: 'Veg + Non-veg options' },
]

export function PricingCards() {
  return <section className="mx-auto grid max-w-5xl gap-4 px-4 py-12 md:grid-cols-2">{plans.map((plan) => <Card key={plan.id}><CardHeader><CardTitle>{plan.name}</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-brand-600">{plan.price}</p><p className="mb-4 text-sm">{plan.desc}</p><Button asChild className="w-full"><Link href={`/checkout?plan=${plan.id}`}>Checkout with Stripe</Link></Button></CardContent></Card>)}</section>
}
