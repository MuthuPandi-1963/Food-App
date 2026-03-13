import { CookingPot, Settings, Bike } from 'lucide-react'

const steps = [
  { title: 'Choose Plan', icon: CookingPot },
  { title: 'Customize', icon: Settings },
  { title: 'Delivered Fresh', icon: Bike },
]

export function HowItWorks() {
  return <section className="mx-auto grid max-w-7xl gap-4 px-4 py-12 md:grid-cols-3">{steps.map((step) => <div key={step.title} className="rounded-xl border bg-white p-5 text-center dark:bg-slate-900"><step.icon className="mx-auto h-8 w-8 text-brand-500" /><h3 className="mt-3 font-semibold">{step.title}</h3></div>)}</section>
}
