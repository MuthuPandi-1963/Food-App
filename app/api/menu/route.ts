import { NextResponse } from 'next/server'
import { dayMenus } from '@/lib/data/meals'

export async function GET() {
  return NextResponse.json(dayMenus)
}
