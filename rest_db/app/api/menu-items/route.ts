import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET() {
  try {
    const results = await query(`
      SELECT 
        m.MenuItemID,
        m.ItemName,
        m.Description,
        m.Price,
        m.CategoryID,
        c.CategoryName
      FROM MenuItem m
      LEFT JOIN MenuCategory c ON m.CategoryID = c.CategoryID
      ORDER BY m.MenuItemID
    `)
    return NextResponse.json(results)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch menu items' },
      { status: 500 }
    )
  }
}

