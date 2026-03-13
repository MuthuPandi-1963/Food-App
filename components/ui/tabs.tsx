'use client'

import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '@/lib/utils'

export const Tabs = TabsPrimitive.Root

export const TabsList = ({ className, ...props }: React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List className={cn('inline-flex h-10 items-center rounded-md bg-slate-100 p-1 dark:bg-slate-800', className)} {...props} />
)

export const TabsTrigger = ({ className, ...props }: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>) => (
  <TabsPrimitive.Trigger className={cn('rounded-sm px-3 py-1.5 text-sm data-[state=active]:bg-white data-[state=active]:shadow dark:data-[state=active]:bg-slate-700', className)} {...props} />
)

export const TabsContent = TabsPrimitive.Content
