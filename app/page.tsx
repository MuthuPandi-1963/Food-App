import { HeroSection } from '@/components/home/HeroSection'
import { HowItWorks } from '@/components/home/HowItWorks'
import { MenuPreview } from '@/components/home/MenuPreview'
import { PricingCards } from '@/components/home/PricingCards'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <section className="mx-auto max-w-7xl px-4"><div className="rounded-xl bg-brand-50 p-4 text-center text-sm font-medium text-brand-700">30 Days | 90 Meals | 100% Authentic | Doorstep Delivery</div></section>
      <HowItWorks />
      <MenuPreview />
      <TestimonialsSection />
      <PricingCards />
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t bg-white p-3 md:hidden dark:bg-slate-900"><a href="/checkout?plan=premium" className="block rounded-md bg-brand-500 py-2 text-center text-sm font-semibold text-white">Start Premium — ₹2,499</a></div>
    </main>
  )
}
