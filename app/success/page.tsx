'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import confetti from 'canvas-confetti'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function SuccessPage() {
  const search = useSearchParams()
  const [details, setDetails] = useState<any>(null)
  const sessionId = search.get('session_id')

  useEffect(() => {
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } })
    if (sessionId) fetch(`/api/verify-session?session_id=${sessionId}`).then((r) => r.json()).then(setDetails)
  }, [sessionId])

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Card>
        <CardHeader><CardTitle>Subscription Confirmed! 🎉</CardTitle></CardHeader>
        <CardContent className="space-y-4 text-sm">
          <p>Thank you for subscribing to Tamil Tiffin Co.</p>
          {details && <pre className="overflow-x-auto rounded bg-slate-100 p-3 text-xs dark:bg-slate-800">{JSON.stringify(details, null, 2)}</pre>}
          <div className="flex gap-3"><Button asChild><Link href="/menu">View Your Menu</Link></Button><Button variant="outline">Download Schedule PDF</Button></div>
        </CardContent>
      </Card>
    </main>
  )
}
