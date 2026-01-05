import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET() {
  try {
    const results = await query('SELECT * FROM `Table` ORDER BY TableID')
    return NextResponse.json(results)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch tables' },
      { status: 500 }
    )
  }
}

