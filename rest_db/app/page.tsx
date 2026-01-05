"use client"

import { useState } from "react"
import { ReservationForm } from "@/components/reservation-form"
import { TableViewer } from "@/components/table-viewer"
import { Sparkles, UtensilsCrossed, Database, Users, Table as TableIcon, Menu, Calendar, ShoppingCart, List } from "lucide-react"
import { Button } from "@/components/ui/button"

type TableType = 'MenuCategory' | 'Customer' | 'Table' | 'MenuItem' | 'Reservation' | 'Order' | 'OrderItem' | null

export default function Home() {
  const [currentView, setCurrentView] = useState<'home' | 'reservation' | TableType>('home')
  const [selectedTable, setSelectedTable] = useState<TableType>(null)

  const handleTableClick = (table: TableType) => {
    setSelectedTable(table)
    setCurrentView(table)
  }

  const handleBackToHome = () => {
    setCurrentView('home')
    setSelectedTable(null)
  }

  const handleReservationClick = () => {
    setCurrentView('reservation')
  }

  const tableButtons = [
    { name: 'MenuCategory', label: 'Menu Categories', icon: Menu },
    { name: 'Customer', label: 'Customers', icon: Users },
    { name: 'Table', label: 'Tables', icon: TableIcon },
    { name: 'MenuItem', label: 'Menu Items', icon: UtensilsCrossed },
    { name: 'Reservation', label: 'Reservations', icon: Calendar },
    { name: 'Order', label: 'Orders', icon: ShoppingCart },
    { name: 'OrderItem', label: 'Order Items', icon: List },
  ]

  // Show table viewer if a table is selected
  if (currentView && currentView !== 'home' && currentView !== 'reservation' && selectedTable) {
    return (
      <main className="min-h-screen px-4 py-12 md:py-20">
        <TableViewer currentTable={selectedTable} onBack={handleBackToHome} />
      </main>
    )
  }

  // Show reservation form
  if (currentView === 'reservation') {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12 md:py-20">
        <div className="w-full max-w-4xl mb-8">
          <Button
            onClick={handleBackToHome}
            variant="outline"
            className="gold-border mb-6"
          >
            ← Back to Home
          </Button>
        </div>
        <div className="w-full max-w-4xl">
          <div className="glass-effect rounded-2xl p-8 md:p-12 shadow-2xl border-[#D4AF37]/30">
            <div className="mb-8 text-center">
              <h2 className="text-3xl md:text-4xl font-serif text-[#D4AF37] font-semibold mb-2">
                Make a Reservation
              </h2>
              <p className="text-gray-400 text-sm md:text-base">
                Please fill in your details below to secure your table
              </p>
            </div>
            <ReservationForm />
          </div>
        </div>
      </main>
    )
  }

  // Show home page with navigation
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-12 md:py-20">
      {/* Hero Section */}
      <div className="text-center mb-12 md:mb-16 space-y-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="h-8 w-8 text-[#D4AF37] animate-pulse" />
          <h1 className="text-4xl md:text-6xl font-serif text-[#D4AF37] font-bold tracking-tight">
            Luxury Dining
          </h1>
          <Sparkles className="h-8 w-8 text-[#D4AF37] animate-pulse" />
        </div>
        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto">
          Restaurant Management System
        </p>
        <div className="flex items-center justify-center gap-2 text-[#C5A059]">
          <UtensilsCrossed className="h-5 w-5" />
          <span className="text-sm font-medium">Database Tables & Reservations</span>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="w-full max-w-6xl space-y-8">
        {/* Quick Actions */}
        <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-2xl border-[#D4AF37]/30">
          <h2 className="text-2xl font-serif text-[#D4AF37] font-semibold mb-6 text-center">
            Quick Actions
          </h2>
          <div className="flex justify-center">
            <Button
              onClick={handleReservationClick}
              size="lg"
              className="gold-border bg-transparent hover:bg-[#D4AF37]/10 text-[#D4AF37] font-serif text-lg min-w-[250px]"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Make Reservation
            </Button>
          </div>
        </div>

        {/* Database Tables */}
        <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-2xl border-[#D4AF37]/30">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Database className="h-6 w-6 text-[#D4AF37]" />
            <h2 className="text-2xl font-serif text-[#D4AF37] font-semibold">
              Database Tables
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tableButtons.map((table) => {
              const Icon = table.icon
              return (
                <Button
                  key={table.name}
                  onClick={() => handleTableClick(table.name as TableType)}
                  variant="outline"
                  className="gold-border h-auto p-6 flex flex-col items-center justify-center gap-3 hover:bg-[#D4AF37]/10 transition-all"
                >
                  <Icon className="h-8 w-8 text-[#D4AF37]" />
                  <span className="text-[#D4AF37] font-serif text-lg">{table.label}</span>
                </Button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-12 text-center text-gray-500 text-sm">
        <p>Restaurant Database Management System</p>
      </div>
    </main>
  )
}
