import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET() {
  try {
    const results = await query(`
      SELECT 
        o.OrderID,
        o.TableID,
        o.CustomerID,
        o.OrderDateTime,
        o.Status,
        t.TableNumber,
        CONCAT(c.FirstName, ' ', c.LastName) AS CustomerName
      FROM \`Order\` o
      LEFT JOIN \`Table\` t ON o.TableID = t.TableID
      LEFT JOIN Customer c ON o.CustomerID = c.CustomerID
      ORDER BY o.OrderDateTime DESC
    `)
    return NextResponse.json(results)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}

