"use client"

import { useState, useEffect } from "react"
import { Calendar, Clock, Users, UtensilsCrossed, User, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Time slots for selection
const TIME_SLOTS = [
  "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
  "20:00", "20:30", "21:00", "21:30", "22:00", "22:30"
]

interface ReservationFormData {
  // Customer fields (maps to Customer table)
  firstName: string
  lastName: string
  phone: string
  email: string
  
  // Reservation fields (maps to Reservation table)
  reservationDate: string
  reservationTime: string
  numberOfPeople: number
  tableId: number | null
  note: string
}

export function ReservationForm() {
  const [formData, setFormData] = useState<ReservationFormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    reservationDate: "",
    reservationTime: "",
    numberOfPeople: 1,
    tableId: null,
    note: "",
  })

  const [allTables, setAllTables] = useState<any[]>([])
  const [filteredTables, setFilteredTables] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })

  // Fetch tables from API
  useEffect(() => {
    const fetchTables = async () => {
      try {
        const response = await fetch('/api/tables')
        if (response.ok) {
          const data = await response.json()
          setAllTables(data)
        }
      } catch (error) {
        console.error('Error fetching tables:', error)
      }
    }
    fetchTables()
  }, [])

  // Filter tables based on number of people and availability
  const handleNumberOfPeopleChange = (value: number) => {
    setFormData(prev => ({ ...prev, numberOfPeople: value, tableId: null }))
    const available = allTables.filter(
      (table: any) => table.Capacity >= value && table.Status === "Available"
    )
    setFilteredTables(available)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setSubmitStatus({ type: null, message: '' })
    
    try {
      // Combine date and time into ReservationDateTime format (YYYY-MM-DD HH:MM:SS)
      const reservationDateTime = `${formData.reservationDate} ${formData.reservationTime}:00`
      
      // Prepare data for database
      const reservationPayload = {
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone,
          email: formData.email,
        },
        reservation: {
          tableId: formData.tableId,
          reservationDateTime: reservationDateTime,
          numberOfPeople: formData.numberOfPeople,
          note: formData.note || null,
        }
      }

      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reservationPayload)
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: 'Reservation created successfully!' })
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          reservationDate: "",
          reservationTime: "",
          numberOfPeople: 1,
          tableId: null,
          note: "",
        })
      } else {
        setSubmitStatus({ type: 'error', message: result.error || 'Failed to create reservation' })
      }
    } catch (error: any) {
      setSubmitStatus({ type: 'error', message: error.message || 'An error occurred' })
    } finally {
      setLoading(false)
    }
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0]

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Section A: Guest Details */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            <User className="h-5 w-5 text-[#D4AF37]" />
          </div>
          <h2 className="text-2xl font-serif text-[#D4AF37] font-semibold">
            Guest Details
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              id="firstName"
              type="text"
              placeholder="Enter your first name"
              value={formData.firstName}
              onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name *</Label>
            <Input
              id="lastName"
              type="text"
              placeholder="Enter your last name"
              value={formData.lastName}
              onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="phone">
              <Phone className="inline h-4 w-4 mr-2" />
              Phone
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="05321000001"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">
              <Mail className="inline h-4 w-4 mr-2" />
              Email *
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>
        </div>
      </div>

      {/* Section B: Reservation Details */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            <UtensilsCrossed className="h-5 w-5 text-[#D4AF37]" />
          </div>
          <h2 className="text-2xl font-serif text-[#D4AF37] font-semibold">
            Reservation Details
          </h2>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="reservationDate">
              <Calendar className="inline h-4 w-4 mr-2" />
              Date *
            </Label>
            <Input
              id="reservationDate"
              type="date"
              min={today}
              value={formData.reservationDate}
              onChange={(e) => setFormData(prev => ({ ...prev, reservationDate: e.target.value }))}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reservationTime">
              <Clock className="inline h-4 w-4 mr-2" />
              Time *
            </Label>
            <Select
              value={formData.reservationTime}
              onValueChange={(value) => setFormData(prev => ({ ...prev, reservationTime: value }))}
              required
            >
              <SelectTrigger id="reservationTime">
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                {TIME_SLOTS.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Number of People */}
        <div className="space-y-2">
          <Label htmlFor="numberOfPeople">
            <Users className="inline h-4 w-4 mr-2" />
            Number of Guests *
          </Label>
          <Input
            id="numberOfPeople"
            type="number"
            min="1"
            max="20"
            value={formData.numberOfPeople}
            onChange={(e) => handleNumberOfPeopleChange(parseInt(e.target.value) || 1)}
            required
          />
        </div>

        {/* Table Selection */}
        <div className="space-y-2">
          <Label htmlFor="tableId">
            <UtensilsCrossed className="inline h-4 w-4 mr-2" />
            Select Table *
          </Label>
          {filteredTables.length === 0 ? (
            <div className="p-4 rounded-md bg-black/30 border border-[#D4AF37]/20 text-gray-400 text-sm">
              No available tables for {formData.numberOfPeople} guest(s). Please adjust the number of guests.
            </div>
          ) : (
            <Select
              value={formData.tableId?.toString() || ""}
              onValueChange={(value) => setFormData(prev => ({ ...prev, tableId: parseInt(value) }))}
              required
            >
              <SelectTrigger id="tableId">
                <SelectValue placeholder="Choose a table" />
              </SelectTrigger>
              <SelectContent>
                {filteredTables.map((table: any) => (
                  <SelectItem key={table.TableID} value={table.TableID.toString()}>
                    Table {table.TableNumber} - Capacity: {table.Capacity} guests
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* Special Request / Note */}
        <div className="space-y-2">
          <Label htmlFor="note">Special Request</Label>
          <Textarea
            id="note"
            placeholder="Any special requests or notes for your reservation..."
            value={formData.note}
            onChange={(e) => setFormData(prev => ({ ...prev, note: e.target.value }))}
            rows={4}
          />
        </div>
      </div>

      {/* Submit Status */}
      {submitStatus.type && (
        <div className={`p-4 rounded-lg ${
          submitStatus.type === 'success' 
            ? 'bg-green-500/20 border border-green-500/30 text-green-400' 
            : 'bg-red-500/20 border border-red-500/30 text-red-400'
        }`}>
          {submitStatus.message}
        </div>
      )}

      {/* Submit Button */}
      <div className="pt-6">
        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="w-full md:w-auto min-w-[200px] gold-border bg-transparent hover:bg-[#D4AF37]/10 text-[#D4AF37] font-serif text-lg disabled:opacity-50"
        >
          {loading ? 'Creating Reservation...' : 'Reserve Now'}
        </Button>
      </div>
    </form>
  )
}

