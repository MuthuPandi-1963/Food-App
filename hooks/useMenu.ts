'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { dayMenus, mealMap, type DayMenu } from '@/lib/data/meals'

type Customizations = Record<number, Pick<DayMenu, 'breakfast' | 'lunch' | 'dinner'>>
const KEY = 'tn-customizations'

export function useCustomizations() {
  return useQuery<Customizations>({
    queryKey: ['customizations'],
    queryFn: () => {
      if (typeof window === 'undefined') return {}
      const raw = localStorage.getItem(KEY)
      return raw ? JSON.parse(raw) : {}
    },
  })
}

export function useMenuQuery() {
  const customizations = useCustomizations()
  return useQuery({
    queryKey: ['menu', customizations.data],
    queryFn: async () => {
      const edits = customizations.data ?? {}
      return dayMenus.map((menu) => ({ ...menu, ...(edits[menu.day] ?? {}) }))
    },
  })
}

export function useMealById(id: string) {
  return useQuery({ queryKey: ['meal', id], queryFn: () => mealMap[id] })
}

export function useCustomizeMeal() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ day, updates }: { day: number; updates: Pick<DayMenu, 'breakfast' | 'lunch' | 'dinner'> }) => {
      const current = (queryClient.getQueryData(['customizations']) as Customizations) ?? {}
      const next = { ...current, [day]: updates }
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    },
    onSuccess: (next, vars) => {
      queryClient.setQueryData(['customizations'], next)
      queryClient.invalidateQueries({ queryKey: ['menu'] })
      toast.success(`Day ${vars.day} menu updated!`)
    },
  })
}

export function resetCustomization(day: number) {
  if (typeof window === 'undefined') return
  const raw = localStorage.getItem(KEY)
  const current: Customizations = raw ? JSON.parse(raw) : {}
  delete current[day]
  localStorage.setItem(KEY, JSON.stringify(current))
}
