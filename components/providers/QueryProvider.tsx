'use client'

import { QueryClientProvider } from '@tanstack/react-query'
import { ReactNode, useState } from 'react'
import { queryClient as defaultClient } from '@/lib/queryClient'

export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(defaultClient)
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
