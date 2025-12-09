'use client'

import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { Building2, Users, CheckCircle, XCircle, Calendar } from 'lucide-react'

interface hostelRoom {
  id: string
  name: string
  type: 'Single' | 'Double' | 'Triple'
  capacity: number
  price: number
  available: number
  selected: boolean
}

export default function hostelRegistration() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const [checkInDate, setCheckInDate] = useState('')
  const [checkOutDate, setCheckOutDate] = useState('')
  const [roommates, setRoommates] = useState<string[]>([])

  // Mock hostel rooms data
  const hostelRooms: hostelRoom[] = [
    { id: '1', name: 'Block A - Room 101', type: 'Single', capacity: 1, price: 500, available: 5, selected: false },
    { id: '2', name: 'Block A - Room 102', type: 'Double', capacity: 2, price: 800, available: 3, selected: false },
    { id: '3', name: 'Block B - Room 201', type: 'Triple', capacity: 3, price: 1000, available: 2, selected: false },
    { id: '4', name: 'Block B - Room 202', type: 'Single', capacity: 1, price: 500, available: 0, selected: false },
    { id: '5', name: 'Block C - Room 301', type: 'Double', capacity: 2, price: 800, available: 4, selected: false },
  ]

  const toggleRoom = (roomId: string) => {
    setSelectedRoom(prev => prev === roomId ? null : roomId)
  }

  const handleSubmit = () => {
    if (!selectedRoom) {
      alert('Please select a room')
      return
    }
    if (!checkInDate || !checkOutDate) {
      alert('Please select check-in and check-out dates')
      return
    }
    const room = hostelRooms.find(r => r.id === selectedRoom)
    alert(`Successfully registered for ${room?.name}! Total fee: ₵${room?.price.toFixed(2)}`)
  }

  const selectedRoomData = hostelRooms.find(r => r.id === selectedRoom)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">hostel Registration</h1>
          <p className="text-gray-600">Register for university accommodation</p>
        </div>

        {/* Date Selection */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-regent-red" />
            Select Dates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-in Date
              </label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-red focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-out Date
              </label>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                min={checkInDate}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-red focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Available Rooms */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <Building2 className="h-5 w-5 mr-2 text-regent-red" />
              Available Rooms
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hostelRooms.map((room) => (
              <div
                key={room.id}
                className={`border-2 rounded-lg p-4 transition-all ${
                  selectedRoom === room.id
                    ? 'border-regent-red bg-red-50'
                    : room.available === 0
                    ? 'border-gray-200 bg-gray-50 opacity-60'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{room.name}</h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 text-xs rounded font-semibold ${
                        room.type === 'Single' ? 'bg-blue-100 text-blue-800' :
                        room.type === 'Double' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {room.type}
                      </span>
                      <span className="text-sm text-gray-600 flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {room.capacity}
                      </span>
                    </div>
                    <p className="text-lg font-bold text-regent-red mb-1">₵{room.price.toFixed(2)}</p>
                    <p className={`text-sm ${room.available > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {room.available > 0 ? `${room.available} available` : 'Fully booked'}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleRoom(room.id)}
                    disabled={room.available === 0}
                    className={`ml-4 p-2 rounded-lg transition-colors ${
                      room.available === 0
                        ? 'bg-gray-200 cursor-not-allowed'
                        : selectedRoom === room.id
                        ? 'bg-regent-red text-white'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {selectedRoom === room.id ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <XCircle className="h-6 w-6" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Room Summary */}
        {selectedRoomData && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Room:</span>
                <span className="font-semibold">{selectedRoomData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Type:</span>
                <span className="font-semibold">{selectedRoomData.type}</span>
              </div>
              {checkInDate && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-in:</span>
                  <span className="font-semibold">{new Date(checkInDate).toLocaleDateString()}</span>
                </div>
              )}
              {checkOutDate && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-out:</span>
                  <span className="font-semibold">{new Date(checkOutDate).toLocaleDateString()}</span>
                </div>
              )}
              <div className="border-t pt-3 flex justify-between">
                <span className="text-lg font-semibold text-gray-900">Total Amount:</span>
                <span className="text-2xl font-bold text-regent-red">
                  ₵{selectedRoomData.price.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={!selectedRoom || !checkInDate || !checkOutDate}
            className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
              !selectedRoom || !checkInDate || !checkOutDate
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-regent-red text-white hover:bg-red-700'
            }`}
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  )
}
