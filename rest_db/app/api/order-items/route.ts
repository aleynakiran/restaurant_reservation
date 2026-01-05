import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET() {
  try {
    const results = await query(`
      SELECT 
        oi.OrderItemID,
        oi.OrderID,
        oi.MenuItemID,
        oi.Quantity,
        oi.UnitPrice,
        (oi.Quantity * oi.UnitPrice) AS LineTotal,
        m.ItemName,
        c.CategoryName
      FROM OrderItem oi
      LEFT JOIN MenuItem m ON oi.MenuItemID = m.MenuItemID
      LEFT JOIN MenuCategory c ON m.CategoryID = c.CategoryID
      ORDER BY oi.OrderItemID
    `)
    return NextResponse.json(results)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch order items' },
      { status: 500 }
    )
  }
}

