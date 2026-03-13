import { NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '')

export async function POST(req: Request) {
  try {
    const { planId, customizations } = await req.json()
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'upi'],
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: 'Tamil Nadu Monthly Meal Plan',
              description: '30 days × 3 meals — Authentic Tamil Cuisine',
            },
            unit_amount: planId === 'premium' ? 249900 : 199900,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/checkout`,
      metadata: { customizations: JSON.stringify(customizations || {}) },
      billing_address_collection: 'required',
      phone_number_collection: { enabled: true },
    })
    return NextResponse.json({ url: session.url })
  } catch (error) {
    return NextResponse.json({ error: 'Checkout failed', detail: `${error}` }, { status: 500 })
  }
}
