'use client'

import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { Upload, FileText, Download, CheckCircle, AlertCircle, Search } from 'lucide-react'

interface Student {
  id: string
  studentId: string
  name: string
  currentGrade?: string
  newGrade: string
}

interface Course {
  code: string
  name: string
  semester: string
  academicYear: string
}

export default function UploadResults() {
  const [selectedCourse, setSelectedCourse] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [uploadMode, setUploadMode] = useState<'manual' | 'file'>('manual')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Mock courses
  const courses: Course[] = [
    { code: 'CS401', name: 'Advanced Database Systems', semester: 'First', academicYear: '2023/2024' },
    { code: 'CS402', name: 'Software Engineering', semester: 'First', academicYear: '2023/2024' },
    { code: 'CS403', name: 'Computer Networks', semester: 'First', academicYear: '2023/2024' },
    { code: 'CS404', name: 'Artificial Intelligence', semester: 'First', academicYear: '2023/2024' },
  ]

  // Mock students
  const allStudents: Student[] = [
    { id: '1', studentId: 'RUCST/2020/001', name: 'John Doe', currentGrade: undefined, newGrade: '' },
    { id: '2', studentId: 'RUCST/2020/002', name: 'Jane Smith', currentGrade: undefined, newGrade: '' },
    { id: '3', studentId: 'RUCST/2020/003', name: 'Michael Johnson', currentGrade: undefined, newGrade: '' },
    { id: '4', studentId: 'RUCST/2020/004', name: 'Sarah Williams', currentGrade: undefined, newGrade: '' },
    { id: '5', studentId: 'RUCST/2020/005', name: 'David Brown', currentGrade: undefined, newGrade: '' },
  ]

  const [students, setStudents] = useState<Student[]>(allStudents)

  const filteredStudents = students.filter(student =>
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleGradeChange = (studentId: string, grade: string) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === studentId ? { ...student, newGrade: grade } : student
      )
    )
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      // In real app, parse the file and populate students
    }
  }

  const downloadTemplate = () => {
    alert('Downloading Excel template...')
    // In real app, generate and download template file
  }

  const handleSubmit = async () => {
    if (!selectedCourse) {
      alert('Please select a course')
      return
    }

    if (uploadMode === 'manual') {
      const incompleteGrades = students.filter(s => !s.newGrade)
      if (incompleteGrades.length > 0) {
        alert(`Please fill in grades for all students. ${incompleteGrades.length} student(s) missing grades.`)
        return
      }
    } else {
      if (!file) {
        alert('Please upload a file')
        return
      }
    }

    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    
    alert('Results uploaded successfully!')
    // Reset form
    setStudents(allStudents.map(s => ({ ...s, newGrade: '' })))
    setFile(null)
  }

  const grades = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F']

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Student Results</h1>
          <p className="text-gray-600">Upload results for your courses</p>
        </div>

        {/* Course Selection */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Course</h2>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-gold focus:border-transparent"
          >
            <option value="">-- Select a course --</option>
            {courses.map((course) => (
              <option key={course.code} value={course.code}>
                {course.code} - {course.name} ({course.semester} {course.academicYear})
              </option>
            ))}
          </select>
        </div>

        {/* Upload Mode Selection */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Upload Mode</h2>
          <div className="flex space-x-4">
            <button
              onClick={() => setUploadMode('manual')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                uploadMode === 'manual'
                  ? 'bg-regent-gold text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Manual Entry
            </button>
            <button
              onClick={() => setUploadMode('file')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                uploadMode === 'file'
                  ? 'bg-regent-gold text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Upload File (Excel)
            </button>
          </div>
        </div>

        {selectedCourse && (
          <>
            {/* File Upload Mode */}
            {uploadMode === 'file' && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Upload Results File</h2>
                  <button
                    onClick={downloadTemplate}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Download className="h-5 w-5" />
                    <span>Download Template</span>
                  </button>
                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer inline-block px-6 py-3 bg-regent-gold text-white rounded-lg hover:bg-yellow-600 transition-colors"
                  >
                    Choose File
                  </label>
                  {file && (
                    <p className="mt-4 text-sm text-gray-600">
                      Selected: <span className="font-semibold">{file.name}</span>
                    </p>
                  )}
                  <p className="mt-2 text-xs text-gray-500">
                    Supported formats: Excel (.xlsx, .xls) or CSV
                  </p>
                </div>
              </div>
            )}

            {/* Manual Entry Mode */}
            {uploadMode === 'manual' && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Enter Grades</h2>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search students..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-gold focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Student ID</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                        <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Current Grade</th>
                        <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">New Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((student) => (
                        <tr key={student.id} className="border-b hover:bg-gray-50">
                          <td className="py-4 px-4 text-sm font-semibold text-gray-900">
                            {student.studentId}
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-700">{student.name}</td>
                          <td className="py-4 px-4 text-center text-sm text-gray-600">
                            {student.currentGrade || '-'}
                          </td>
                          <td className="py-4 px-4">
                            <select
                              value={student.newGrade}
                              onChange={(e) => handleGradeChange(student.id, e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-gold focus:border-transparent"
                            >
                              <option value="">-- Select --</option>
                              {grades.map((grade) => (
                                <option key={grade} value={grade}>
                                  {grade}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Info Alert */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-blue-500 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-700">
                    <strong>Note:</strong> Please review all grades before submitting. 
                    Once submitted, results will be visible to students and changes will require approval.
                  </p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`flex items-center space-x-2 px-8 py-3 rounded-lg font-semibold transition-colors ${
                  isSubmitting
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-regent-gold text-white hover:bg-yellow-600'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-5 w-5" />
                    <span>Upload Results</span>
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
