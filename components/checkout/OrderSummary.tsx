import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function OrderSummary({ plan }: { plan: 'basic' | 'premium' }) {
  const amount = plan === 'premium' ? 2499 : 1999
  return (
    <Card>
      <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>Plan: {plan === 'premium' ? 'Premium' : 'Basic'}</p>
        <p>Duration: 30 days</p>
        <p>Meals: 90</p>
        <p className="text-lg font-bold text-brand-600">Total: ₹{amount}</p>
      </CardContent>
    </Card>
  )
}
