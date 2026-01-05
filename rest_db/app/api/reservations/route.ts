import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET() {
  try {
    const results = await query(`
      SELECT 
        r.ReservationID,
        r.CustomerID,
        r.TableID,
        r.ReservationDateTime,
        r.NumberOfPeople,
        r.Note,
        CONCAT(c.FirstName, ' ', c.LastName) AS CustomerName,
        t.TableNumber,
        t.Capacity
      FROM Reservation r
      LEFT JOIN Customer c ON r.CustomerID = c.CustomerID
      LEFT JOIN \`Table\` t ON r.TableID = t.TableID
      ORDER BY r.ReservationDateTime DESC
    `)
    return NextResponse.json(results)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch reservations' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customer, reservation } = body

    // First, check if customer exists by email, or create new customer
    let customerId: number

    if (customer.email) {
      const existingCustomer = await query(
        'SELECT CustomerID FROM Customer WHERE Email = ?',
        [customer.email]
      ) as any[]

      if (existingCustomer.length > 0) {
        customerId = existingCustomer[0].CustomerID
        // Update customer info if provided
        if (customer.firstName || customer.lastName || customer.phone) {
          await query(
            'UPDATE Customer SET FirstName = COALESCE(?, FirstName), LastName = COALESCE(?, LastName), Phone = COALESCE(?, Phone) WHERE CustomerID = ?',
            [customer.firstName || null, customer.lastName || null, customer.phone || null, customerId]
          )
        }
      } else {
        // Create new customer
        const insertResult = await query(
          'INSERT INTO Customer (FirstName, LastName, Phone, Email) VALUES (?, ?, ?, ?)',
          [customer.firstName, customer.lastName, customer.phone || null, customer.email]
        ) as any
        customerId = insertResult.insertId
      }
    } else {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    // Call stored procedure sp_create_reservation
    await query(
      'CALL sp_create_reservation(?, ?, ?, ?, ?)',
      [
        customerId,
        reservation.tableId,
        reservation.reservationDateTime,
        reservation.numberOfPeople,
        reservation.note || null
      ]
    )

    return NextResponse.json({ 
      success: true, 
      message: 'Reservation created successfully',
      customerId,
      reservationId: reservation.tableId
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create reservation' },
      { status: 500 }
    )
  }
}

