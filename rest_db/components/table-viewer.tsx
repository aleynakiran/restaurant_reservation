"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Database } from "lucide-react"
import { Button } from "@/components/ui/button"

type TableType = 'MenuCategory' | 'Customer' | 'Table' | 'MenuItem' | 'Reservation' | 'Order' | 'OrderItem' | null

interface TableViewerProps {
  currentTable: TableType
  onBack: () => void
}

export function TableViewer({ currentTable, onBack }: TableViewerProps) {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!currentTable) return

    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const endpoint = getEndpoint(currentTable)
        const response = await fetch(endpoint)
        if (!response.ok) throw new Error('Failed to fetch data')
        const result = await response.json()
        setData(result)
      } catch (err: any) {
        setError(err.message || 'Failed to load data')
        console.error('Error fetching data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [currentTable])

  const getEndpoint = (table: TableType): string => {
    const endpoints: Record<string, string> = {
      'MenuCategory': '/api/menu-categories',
      'Customer': '/api/customers',
      'Table': '/api/tables',
      'MenuItem': '/api/menu-items',
      'Reservation': '/api/reservations',
      'Order': '/api/orders',
      'OrderItem': '/api/order-items',
    }
    return endpoints[table || ''] || ''
  }

  if (!currentTable) return null

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto">
        <div className="mb-6 flex items-center gap-4">
          <Button onClick={onBack} variant="outline" className="gold-border">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Button>
        </div>
        <div className="glass-effect rounded-2xl p-8 text-center">
          <p className="text-[#D4AF37]">Loading...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full max-w-7xl mx-auto">
        <div className="mb-6 flex items-center gap-4">
          <Button onClick={onBack} variant="outline" className="gold-border">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Button>
        </div>
        <div className="glass-effect rounded-2xl p-8 text-center">
          <p className="text-red-400">Error: {error}</p>
          <p className="text-gray-400 text-sm mt-2">Make sure your database is connected and .env.local is configured.</p>
        </div>
      </div>
    )
  }

  const renderTable = () => {
    switch (currentTable) {
      case 'MenuCategory':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-[#D4AF37] mb-4">Menu Categories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.map((cat: any) => (
                <div key={cat.CategoryID} className="glass-effect p-4 rounded-lg border-[#D4AF37]/20">
                  <div className="text-[#D4AF37] font-semibold">ID: {cat.CategoryID}</div>
                  <div className="text-white mt-2">{cat.CategoryName}</div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'Customer':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-[#D4AF37] mb-4">Customers</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-[#D4AF37]/30">
                    <th className="text-left p-3 text-[#D4AF37] font-serif">ID</th>
                    <th className="text-left p-3 text-[#D4AF37] font-serif">First Name</th>
                    <th className="text-left p-3 text-[#D4AF37] font-serif">Last Name</th>
                    <th className="text-left p-3 text-[#D4AF37] font-serif">Phone</th>
                    <th className="text-left p-3 text-[#D4AF37] font-serif">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((cust: any) => (
                    <tr key={cust.CustomerID} className="border-b border-[#D4AF37]/10 hover:bg-[#D4AF37]/5">
                      <td className="p-3 text-white">{cust.CustomerID}</td>
                      <td className="p-3 text-gray-300">{cust.FirstName}</td>
                      <td className="p-3 text-gray-300">{cust.LastName}</td>
                      <td className="p-3 text-gray-300">{cust.Phone || '-'}</td>
                      <td className="p-3 text-gray-300">{cust.Email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'Table':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-[#D4AF37] mb-4">Tables</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.map((table: any) => (
                <div key={table.TableID} className="glass-effect p-5 rounded-lg border-[#D4AF37]/20">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-serif text-[#D4AF37]">Table {table.TableNumber}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      table.Status === 'Available' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      table.Status === 'Reserved' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                      'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {table.Status}
                    </span>
                  </div>
                  <div className="text-gray-300 space-y-1">
                    <div>ID: {table.TableID}</div>
                    <div>Capacity: {table.Capacity} guests</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'MenuItem':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-[#D4AF37] mb-4">Menu Items</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.map((item: any) => (
                <div key={item.MenuItemID} className="glass-effect p-5 rounded-lg border-[#D4AF37]/20">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-lg font-serif text-[#D4AF37]">{item.ItemName}</h4>
                      <p className="text-sm text-gray-400 mt-1">{item.Description}</p>
                    </div>
                    <span className="text-[#D4AF37] font-semibold text-lg">{parseFloat(item.Price).toFixed(2)} ₺</span>
                  </div>
                  <div className="mt-3 text-xs text-gray-500">
                    ID: {item.MenuItemID} | Category: {item.CategoryName || 'N/A'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'Reservation':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-[#D4AF37] mb-4">Reservations</h3>
            <div className="space-y-3">
              {data.map((res: any) => (
                <div key={res.ReservationID} className="glass-effect p-5 rounded-lg border-[#D4AF37]/20">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-[#D4AF37] font-semibold mb-2">Reservation #{res.ReservationID}</div>
                      <div className="text-gray-300 space-y-1 text-sm">
                        <div>Customer: {res.CustomerName || `ID: ${res.CustomerID}`}</div>
                        <div>Table: {res.TableNumber}</div>
                        <div>Date & Time: {res.ReservationDateTime}</div>
                        <div>Guests: {res.NumberOfPeople}</div>
                        {res.Note && <div>Note: {res.Note}</div>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'Order':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-[#D4AF37] mb-4">Orders</h3>
            <div className="space-y-3">
              {data.map((order: any) => (
                <div key={order.OrderID} className="glass-effect p-5 rounded-lg border-[#D4AF37]/20">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[#D4AF37] font-semibold mb-2">Order #{order.OrderID}</div>
                      <div className="text-gray-300 space-y-1 text-sm">
                        <div>Table: {order.TableNumber}</div>
                        <div>Customer: {order.CustomerName || (order.CustomerID ? `ID: ${order.CustomerID}` : 'Walk-in')}</div>
                        <div>Date & Time: {order.OrderDateTime}</div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.Status === 'Completed' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      order.Status === 'Served' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                      order.Status === 'Preparing' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                      'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {order.Status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'OrderItem':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-[#D4AF37] mb-4">Order Items</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-[#D4AF37]/30">
                    <th className="text-left p-3 text-[#D4AF37] font-serif">ID</th>
                    <th className="text-left p-3 text-[#D4AF37] font-serif">Order ID</th>
                    <th className="text-left p-3 text-[#D4AF37] font-serif">Menu Item</th>
                    <th className="text-left p-3 text-[#D4AF37] font-serif">Quantity</th>
                    <th className="text-left p-3 text-[#D4AF37] font-serif">Unit Price</th>
                    <th className="text-left p-3 text-[#D4AF37] font-serif">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item: any) => (
                    <tr key={item.OrderItemID} className="border-b border-[#D4AF37]/10 hover:bg-[#D4AF37]/5">
                      <td className="p-3 text-white">{item.OrderItemID}</td>
                      <td className="p-3 text-gray-300">#{item.OrderID}</td>
                      <td className="p-3 text-gray-300">{item.ItemName}</td>
                      <td className="p-3 text-gray-300">{item.Quantity}</td>
                      <td className="p-3 text-gray-300">{parseFloat(item.UnitPrice).toFixed(2)} ₺</td>
                      <td className="p-3 text-[#D4AF37] font-semibold">{parseFloat(item.LineTotal).toFixed(2)} ₺</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <Button
          onClick={onBack}
          variant="outline"
          className="gold-border"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Menu
        </Button>
        <div className="flex items-center gap-2">
          <Database className="h-5 w-5 text-[#D4AF37]" />
          <h2 className="text-2xl font-serif text-[#D4AF37]">{currentTable}</h2>
        </div>
      </div>
      
      <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-2xl border-[#D4AF37]/30">
        {renderTable()}
      </div>
    </div>
  )
}
