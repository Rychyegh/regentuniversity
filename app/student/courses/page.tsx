'use client'

import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { BookOpen, CheckCircle, XCircle, Search } from 'lucide-react'

interface Course {
  id: string
  code: string
  name: string
  credits: number
  lecturer: string
  registered: boolean
  prerequisite?: string
}

export default function CourseRegistration() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCourses, setSelectedCourses] = useState<string[]>(['CS401', 'CS402'])

  // Mock courses data
  const availableCourses: Course[] = [
    { id: 'CS401', code: 'CS401', name: 'Advanced Database Systems', credits: 3, lecturer: 'Dr. Jane Smith', registered: true },
    { id: 'CS402', code: 'CS402', name: 'Software Engineering', credits: 3, lecturer: 'Prof. John Brown', registered: true },
    { id: 'CS403', code: 'CS403', name: 'Computer Networks', credits: 3, lecturer: 'Dr. Mary Johnson', registered: false },
    { id: 'CS404', code: 'CS404', name: 'Artificial Intelligence', credits: 3, lecturer: 'Dr. Peter Williams', registered: false },
    { id: 'CS405', code: 'CS405', name: 'Web Development', credits: 3, lecturer: 'Dr. Sarah Davis', registered: false },
    { id: 'CS406', code: 'CS406', name: 'Mobile App Development', credits: 3, lecturer: 'Dr. Michael Wilson', registered: false },
    { id: 'MATH401', code: 'MATH401', name: 'Advanced Mathematics', credits: 3, lecturer: 'Prof. Robert Taylor', registered: false, prerequisite: 'MATH301' },
  ]

  const filteredCourses = availableCourses.filter(course =>
    course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const toggleCourse = (courseId: string) => {
    setSelectedCourses(prev =>
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    )
  }

  const handleSubmit = () => {
    alert(`Successfully registered for ${selectedCourses.length} course(s)!`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Registration</h1>
          <p className="text-gray-600">Register for courses for the current semester</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses by code or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-red focus:border-transparent"
            />
          </div>
        </div>

        {/* Course List */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-regent-red" />
              Available Courses
            </h2>
            <div className="text-sm text-gray-600">
              Selected: <span className="font-semibold">{selectedCourses.length}</span> courses
            </div>
          </div>

          <div className="space-y-4">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className={`border-2 rounded-lg p-4 transition-all ${
                  selectedCourses.includes(course.id)
                    ? 'border-regent-red bg-red-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{course.code}</h3>
                      {course.registered && (
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                          Registered
                        </span>
                      )}
                    </div>
                    <p className="text-gray-700 mb-2">{course.name}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Credits: {course.credits}</span>
                      <span>•</span>
                      <span>Lecturer: {course.lecturer}</span>
                      {course.prerequisite && (
                        <>
                          <span>•</span>
                          <span className="text-orange-600">Prerequisite: {course.prerequisite}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleCourse(course.id)}
                    disabled={course.registered}
                    className={`ml-4 p-2 rounded-lg transition-colors ${
                      course.registered
                        ? 'bg-gray-200 cursor-not-allowed'
                        : selectedCourses.includes(course.id)
                        ? 'bg-regent-red text-white'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {selectedCourses.includes(course.id) ? (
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

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={selectedCourses.length === 0}
            className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
              selectedCourses.length === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-regent-red text-white hover:bg-red-700'
            }`}
          >
            Register Selected Courses ({selectedCourses.length})
          </button>
        </div>
      </div>
    </div>
  )
}
