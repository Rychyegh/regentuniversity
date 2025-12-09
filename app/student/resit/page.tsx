'use client'

import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react'

interface ResitCourse {
  id: string
  code: string
  name: string
  grade: string
  semester: string
  academicYear: string
  selected: boolean
}

export default function ResitRegistration() {
  const [selectedResits, setSelectedResits] = useState<string[]>([])

  // Mock resit courses data
  const resitCourses: ResitCourse[] = [
    { id: '1', code: 'CS301', name: 'Data Structures', grade: 'D', semester: 'First', academicYear: '2022/2023', selected: false },
    { id: '2', code: 'MATH201', name: 'Calculus II', grade: 'F', semester: 'Second', academicYear: '2022/2023', selected: false },
    { id: '3', code: 'PHY101', name: 'Physics I', grade: 'D+', semester: 'First', academicYear: '2021/2022', selected: false },
  ]

  const toggleResit = (courseId: string) => {
    setSelectedResits(prev =>
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    )
  }

  const handleSubmit = () => {
    if (selectedResits.length === 0) {
      alert('Please select at least one course for resit')
      return
    }
    alert(`Successfully registered for ${selectedResits.length} resit course(s)!`)
  }

  const getGradeColor = (grade: string) => {
    if (grade === 'F') return 'bg-red-100 text-red-800'
    if (grade === 'D' || grade === 'D+') return 'bg-orange-100 text-orange-800'
    return 'bg-yellow-100 text-yellow-800'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resit Registration</h1>
          <p className="text-gray-600">Register for courses you need to resit</p>
        </div>

        {/* Info Alert */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
          <div className="flex items-start">
            <AlertCircle className="h-5 w-5 text-blue-500 mr-3 mt-0.5" />
            <div>
              <p className="text-sm text-blue-700">
                <strong>Note:</strong> You can only register for courses with grades below C. 
                Resit registration fee is ₵50.00 per course.
              </p>
            </div>
          </div>
        </div>

        {/* Resit Courses List */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Eligible Courses for Resit</h2>
            <div className="text-sm text-gray-600">
              Selected: <span className="font-semibold">{selectedResits.length}</span> course(s)
            </div>
          </div>

          {resitCourses.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <p className="text-lg text-gray-600">No courses available for resit</p>
              <p className="text-sm text-gray-500 mt-2">All your courses meet the minimum grade requirement</p>
            </div>
          ) : (
            <div className="space-y-4">
              {resitCourses.map((course) => (
                <div
                  key={course.id}
                  className={`border-2 rounded-lg p-4 transition-all ${
                    selectedResits.includes(course.id)
                      ? 'border-regent-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{course.code}</h3>
                        <span className={`px-2 py-1 text-xs rounded font-semibold ${getGradeColor(course.grade)}`}>
                          Grade: {course.grade}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-2">{course.name}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>Semester: {course.semester}</span>
                        <span>•</span>
                        <span>Academic Year: {course.academicYear}</span>
                        <span>•</span>
                        <span className="font-semibold text-regent-red">Fee: ₵50.00</span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleResit(course.id)}
                      className={`ml-4 p-2 rounded-lg transition-colors ${
                        selectedResits.includes(course.id)
                          ? 'bg-regent-red text-white'
                          : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                    >
                      {selectedResits.includes(course.id) ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : (
                        <XCircle className="h-6 w-6" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Total Fee and Submit */}
        {selectedResits.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-600">Total Resit Fee</p>
                <p className="text-2xl font-bold text-regent-red">
                  ₵{(selectedResits.length * 50).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={selectedResits.length === 0}
            className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
              selectedResits.length === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-regent-red text-white hover:bg-red-700'
            }`}
          >
            Register for Resit ({selectedResits.length} course{selectedResits.length !== 1 ? 's' : ''})
          </button>
        </div>
      </div>
    </div>
  )
}
