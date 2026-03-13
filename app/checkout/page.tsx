'use client'

import { useSearchParams } from 'next/navigation'
import { OrderSummary } from '@/components/checkout/OrderSummary'
import { CheckoutButton } from '@/components/checkout/CheckoutButton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useCustomizations } from '@/hooks/useMenu'

export default function CheckoutPage() {
  const search = useSearchParams()
  const plan = (search.get('plan') === 'basic' ? 'basic' : 'premium') as 'basic' | 'premium'
  const { data } = useCustomizations()

  return (
    <main className="mx-auto grid max-w-5xl gap-6 px-4 py-10 md:grid-cols-2">
      <OrderSummary plan={plan} />
      <Card>
        <CardHeader><CardTitle>Customization Summary</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm">
          {Object.entries(data || {}).length === 0 ? <p>No customized days yet.</p> : Object.entries(data || {}).map(([day, meals]) => <p key={day}>Day {day}: {Object.values(meals).join(' / ')}</p>)}
          <CheckoutButton planId={plan} customizations={data || {}} />
          <div className="rounded-md bg-emerald-50 p-3 text-xs text-emerald-700">🔒 SSL · Stripe Secured · UPI Accepted</div>
        </CardContent>
      </Card>
    </main>
  )
}
