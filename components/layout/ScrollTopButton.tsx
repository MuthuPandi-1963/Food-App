'use client'

import { ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ScrollTopButton() {
  return <Button className="fixed bottom-5 right-5 z-40 rounded-full" size="icon" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp className="h-4 w-4" /></Button>
}
