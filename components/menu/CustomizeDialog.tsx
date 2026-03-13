'use client'

import * as React from 'react'
import { useMemo, useState } from 'react'
import { DayMenu, meals, mealMap } from '@/lib/data/meals'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCustomizeMeal, resetCustomization } from '@/hooks/useMenu'
import { useQueryClient } from '@tanstack/react-query'

export function CustomizeDialog({ day, children }: { day: DayMenu; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ breakfast: day.breakfast, lunch: day.lunch, dinner: day.dinner })
  const mutation = useCustomizeMeal()
  const queryClient = useQueryClient()

  const options = useMemo(() => ({
    breakfast: meals.filter((m) => m.category === 'breakfast'),
    lunch: meals.filter((m) => m.category === 'lunch'),
    dinner: meals.filter((m) => m.category === 'dinner'),
  }), [])

  const onSave = () => mutation.mutate({ day: day.day, updates: form }, { onSuccess: () => setOpen(false) })
  const onReset = () => {
    setForm({ breakfast: day.breakfast, lunch: day.lunch, dinner: day.dinner })
    resetCustomization(day.day)
    queryClient.invalidateQueries({ queryKey: ['customizations'] })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Customize Day {day.day}</DialogTitle><DialogDescription>{day.date}</DialogDescription></DialogHeader>
        {(['breakfast', 'lunch', 'dinner'] as const).map((slot) => (
          <div key={slot} className="space-y-2">
            <p className="text-sm font-medium capitalize">{slot}</p>
            <Select value={form[slot]} onValueChange={(value) => setForm((prev) => ({ ...prev, [slot]: value }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {options[slot].map((meal) => <SelectItem key={meal.id} value={meal.id}>{meal.name} ({mealMap[meal.id].tamil})</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        ))}
        <div className="mt-4 flex justify-end gap-2"><Button variant="outline" onClick={onReset}>Reset to Default</Button><Button onClick={onSave}>Save changes</Button></div>
      </DialogContent>
    </Dialog>
  )
}
