'use client'

import Navbar from '@/components/Navbar'
import { Award, BookOpen, Download, Search, Filter } from 'lucide-react'
import { useState } from 'react'

interface CourseResult {
  code: string
  name: string
  credit: number
  grade: string
  points: number
  semester: string
  academicYear: string
}

interface SemesterResult {
  semester: string
  academicYear: string
  courses: CourseResult[]
  cwa: number
  totalCredits: number
}

export default function StudentResults() {
  const [selectedSemester, setSelectedSemester] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Mock results data
  const results: SemesterResult[] = [
    {
      semester: 'First',
      academicYear: '2023/2024',
      cwa: 3.75,
      totalCredits: 18,
      courses: [
        { code: 'CS401', name: 'Advanced Database Systems', credit: 3, grade: 'A', points: 12, semester: 'First', academicYear: '2023/2024' },
        { code: 'CS402', name: 'Software Engineering', credit: 3, grade: 'A-', points: 10.5, semester: 'First', academicYear: '2023/2024' },
        { code: 'CS403', name: 'Computer Networks', credit: 3, grade: 'B+', points: 9, semester: 'First', academicYear: '2023/2024' },
        { code: 'CS404', name: 'Artificial Intelligence', credit: 3, grade: 'A', points: 12, semester: 'First', academicYear: '2023/2024' },
        { code: 'CS405', name: 'Web Development', credit: 3, grade: 'B', points: 9, semester: 'First', academicYear: '2023/2024' },
        { code: 'MATH401', name: 'Advanced Mathematics', credit: 3, grade: 'A-', points: 10.5, semester: 'First', academicYear: '2023/2024' },
      ],
    },
    {
      semester: 'Second',
      academicYear: '2022/2023',
      cwa: 3.60,
      totalCredits: 18,
      courses: [
        { code: 'CS301', name: 'Data Structures', credit: 3, grade: 'B+', points: 9, semester: 'Second', academicYear: '2022/2023' },
        { code: 'CS302', name: 'Algorithms', credit: 3, grade: 'A-', points: 10.5, semester: 'Second', academicYear: '2022/2023' },
        { code: 'CS303', name: 'Operating Systems', credit: 3, grade: 'B', points: 9, semester: 'Second', academicYear: '2022/2023' },
        { code: 'CS304', name: 'Software Design', credit: 3, grade: 'A', points: 12, semester: 'Second', academicYear: '2022/2023' },
        { code: 'CS305', name: 'Database Management', credit: 3, grade: 'B+', points: 9, semester: 'Second', academicYear: '2022/2023' },
        { code: 'MATH301', name: 'Statistics', credit: 3, grade: 'A', points: 12, semester: 'Second', academicYear: '2022/2023' },
      ],
    },
  ]

  const calculateCWA = () => {
    const totalPoints = results.reduce((sum, sem) => 
      sum + sem.courses.reduce((s, c) => s + c.points, 0), 0
    )
    const totalCredits = results.reduce((sum, sem) => 
      sum + sem.totalCredits, 0
    )
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00'
  }

  const getGradeColor = (grade: string) => {
    if (grade === 'A' || grade === 'A-') return 'bg-green-100 text-green-800'
    if (grade === 'B+' || grade === 'B') return 'bg-blue-100 text-blue-800'
    if (grade === 'C+' || grade === 'C') return 'bg-yellow-100 text-yellow-800'
    if (grade === 'D+' || grade === 'D') return 'bg-orange-100 text-orange-800'
    return 'bg-red-100 text-red-800'
  }

  const filteredResults = results.filter(result => {
    if (selectedSemester !== 'all') {
      return `${result.semester} ${result.academicYear}` === selectedSemester
    }
    return true
  })

  const allCourses = filteredResults.flatMap(result => result.courses)
  const filteredCourses = allCourses.filter(course =>
    course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Academic Results</h1>
          <p className="text-gray-600">View your course results and academic performance</p>
        </div>

        {/* CGPA Summary */}
        <div className="bg-gradient-to-r from-regent-red to-red-700 rounded-lg shadow-md p-6 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg mb-2">Cumulative Weighted Average (CWA)</p>
              <p className="text-4xl font-bold">{calculateCWA()}</p>
            </div>
            <Award className="h-16 w-16 opacity-20" />
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-red focus:border-transparent"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-red focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Semesters</option>
                {results.map((result) => (
                  <option key={`${result.semester} ${result.academicYear}`} value={`${result.semester} ${result.academicYear}`}>
                    {result.semester} Semester {result.academicYear}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results by Semester */}
        {selectedSemester === 'all' && (
          <div className="space-y-6">
            {results.map((result, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {result.semester} Semester {result.academicYear}
                    </h2>
                    <p className="text-sm text-gray-600">Total Credits: {result.totalCredits}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Semester CWA</p>
                    <p className="text-2xl font-bold text-regent-red">{result.cwa.toFixed(2)}</p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Course Code</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Course Name</th>
                        <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Credit</th>
                        <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Grade</th>
                        <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.courses.map((course, idx) => (
                        <tr key={idx} className="border-b hover:bg-gray-50">
                          <td className="py-4 px-4 text-sm font-semibold text-gray-900">{course.code}</td>
                          <td className="py-4 px-4 text-sm text-gray-700">{course.name}</td>
                          <td className="py-4 px-4 text-sm text-center text-gray-700">{course.credit}</td>
                          <td className="py-4 px-4 text-center">
                            <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getGradeColor(course.grade)}`}>
                              {course.grade}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-center font-semibold text-gray-900">{course.points.toFixed(1)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Filtered Results */}
        {selectedSemester !== 'all' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              {selectedSemester} Results
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Course Code</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Course Name</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Credit</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Grade</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.map((course, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="py-4 px-4 text-sm font-semibold text-gray-900">{course.code}</td>
                      <td className="py-4 px-4 text-sm text-gray-700">{course.name}</td>
                      <td className="py-4 px-4 text-sm text-center text-gray-700">{course.credit}</td>
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getGradeColor(course.grade)}`}>
                          {course.grade}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-center font-semibold text-gray-900">{course.points.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Download Button */}
        <div className="mt-6 flex justify-end">
          <button className="flex items-center space-x-2 px-6 py-3 bg-regent-red text-white rounded-lg hover:bg-red-700 transition-colors">
            <Download className="h-5 w-5" />
            <span>Download Results (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  )
}
