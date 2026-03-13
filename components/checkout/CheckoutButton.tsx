'use client'

import { loadStripe } from '@stripe/stripe-js'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/api'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

export function CheckoutButton({ planId, customizations }: { planId: 'basic' | 'premium'; customizations: unknown }) {
  const onCheckout = async () => {
    const { data } = await api.post('/checkout', { planId, customizations })
    if (data.url) {
      const stripe = await stripePromise
      if (stripe) window.location.href = data.url
    }
  }

  return <Button className="w-full" onClick={onCheckout}>Pay with Stripe (UPI/Card)</Button>
}
