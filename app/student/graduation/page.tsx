'use client'

import Navbar from '@/components/Navbar'
import { GraduationCap, Search, Award, CheckCircle, XCircle } from 'lucide-react'
import { useState } from 'react'

interface GraduationCandidate {
  studentId: string
  name: string
  program: string
  cgpa: number
  classOfHonor: string
  status: 'eligible' | 'pending' | 'not-eligible'
}

export default function GraduationList() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterClass, setFilterClass] = useState<string>('all')

  // Mock graduation data
  const currentStudent: GraduationCandidate = {
    studentId: 'RUCST/2020/001',
    name: 'John Doe',
    program: 'BSc Computer Science',
    cgpa: 3.75,
    classOfHonor: 'Second Class Upper',
    status: 'eligible',
  }

  const allCandidates: GraduationCandidate[] = [
    { studentId: 'RUCST/2020/001', name: 'John Doe', program: 'BSc Computer Science', cgpa: 3.75, classOfHonor: 'Second Class Upper', status: 'eligible' },
    { studentId: 'RUCST/2020/002', name: 'Jane Smith', program: 'BSc Computer Science', cgpa: 3.85, classOfHonor: 'First Class', status: 'eligible' },
    { studentId: 'RUCST/2020/003', name: 'Michael Johnson', program: 'BSc Information Technology', cgpa: 3.45, classOfHonor: 'Second Class Lower', status: 'eligible' },
    { studentId: 'RUCST/2020/004', name: 'Sarah Williams', program: 'BSc Computer Science', cgpa: 3.90, classOfHonor: 'First Class', status: 'eligible' },
    { studentId: 'RUCST/2020/005', name: 'David Brown', program: 'BSc Information Technology', cgpa: 3.20, classOfHonor: 'Third Class', status: 'pending' },
    { studentId: 'RUCST/2020/006', name: 'Emily Davis', program: 'BSc Computer Science', cgpa: 2.80, classOfHonor: 'Pass', status: 'not-eligible' },
  ]

  const filteredCandidates = allCandidates.filter(candidate => {
    const matchesSearch = 
      candidate.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.program.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesClass = filterClass === 'all' || candidate.classOfHonor === filterClass
    
    return matchesSearch && matchesClass
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'eligible':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'pending':
        return <Award className="h-5 w-5 text-yellow-500" />
      case 'not-eligible':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'eligible':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'not-eligible':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getClassColor = (classOfHonor: string) => {
    if (classOfHonor === 'First Class') return 'text-regent-gold font-bold'
    if (classOfHonor === 'Second Class Upper') return 'text-blue-600 font-semibold'
    if (classOfHonor === 'Second Class Lower') return 'text-green-600 font-semibold'
    return 'text-gray-700'
  }

  const uniqueClasses = Array.from(new Set(allCandidates.map(c => c.classOfHonor)))

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Graduation List</h1>
          <p className="text-gray-600">View the list of students eligible for graduation</p>
        </div>

        {/* Student Status Card */}
        <div className="bg-gradient-to-r from-regent-red to-red-700 rounded-lg shadow-md p-6 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg mb-2">Your Graduation Status</p>
              <h2 className="text-2xl font-bold mb-2">{currentStudent.name}</h2>
              <p className="text-sm opacity-90">{currentStudent.studentId} • {currentStudent.program}</p>
              <div className="mt-4 flex items-center space-x-4">
                <div>
                  <p className="text-sm opacity-90">CGPA</p>
                  <p className="text-xl font-bold">{currentStudent.cgpa}</p>
                </div>
                <div>
                  <p className="text-sm opacity-90">Class of Honor</p>
                  <p className="text-xl font-bold">{currentStudent.classOfHonor}</p>
                </div>
                <div className="ml-auto">
                  {currentStudent.status === 'eligible' && (
                    <span className="inline-flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 rounded-lg">
                      <CheckCircle className="h-5 w-5" />
                      <span>Eligible for Graduation</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
            <GraduationCap className="h-24 w-24 opacity-20" />
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, ID, or program..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-red focus:border-transparent"
              />
            </div>
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-red focus:border-transparent"
            >
              <option value="all">All Classes</option>
              {uniqueClasses.map((classOfHonor) => (
                <option key={classOfHonor} value={classOfHonor}>
                  {classOfHonor}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Graduation List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <GraduationCap className="h-5 w-5 mr-2 text-regent-red" />
              Graduation Candidates ({filteredCandidates.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Student ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Program</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">CGPA</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Class of Honor</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredCandidates.map((candidate, index) => (
                  <tr 
                    key={index} 
                    className={`border-b hover:bg-gray-50 ${
                      candidate.studentId === currentStudent.studentId ? 'bg-blue-50' : ''
                    }`}
                  >
                    <td className="py-4 px-4 text-sm font-semibold text-gray-900">
                      {candidate.studentId}
                      {candidate.studentId === currentStudent.studentId && (
                        <span className="ml-2 text-xs text-blue-600">(You)</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">{candidate.name}</td>
                    <td className="py-4 px-4 text-sm text-gray-700">{candidate.program}</td>
                    <td className="py-4 px-4 text-sm text-center font-semibold text-gray-900">
                      {candidate.cgpa.toFixed(2)}
                    </td>
                    <td className={`py-4 px-4 text-sm text-center ${getClassColor(candidate.classOfHonor)}`}>
                      {candidate.classOfHonor}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(
                          candidate.status
                        )}`}
                      >
                        {getStatusIcon(candidate.status)}
                        <span className="capitalize">{candidate.status.replace('-', ' ')}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Note */}
        <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> The graduation list is subject to final approval by the Academic Board. 
            Students must clear all outstanding fees and requirements before graduation.
          </p>
        </div>
      </div>
    </div>
  )
}
