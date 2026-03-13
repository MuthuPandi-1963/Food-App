import { Badge } from '@/components/ui/badge'

export function MealBadge({ type }: { type: 'veg' | 'non-veg' }) {
  return <Badge className={type === 'veg' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>{type === 'veg' ? 'Veg' : 'Non-veg'}</Badge>
}
