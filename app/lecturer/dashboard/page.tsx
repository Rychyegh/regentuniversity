'use client'

import Navbar from '@/components/Navbar'
import { BookOpen, Users, Upload, FileText, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function LecturerDashboard() {
  // Mock lecturer data
  const lecturerData = {
    name: 'Dr. Jane Smith',
    department: 'Computer Science',
    email: 'jane.smith@regent.edu',
  }

  const stats = [
    { label: 'Courses Teaching', value: '4', icon: BookOpen, color: 'bg-blue-500' },
    { label: 'Total Students', value: '120', icon: Users, color: 'bg-green-500' },
    { label: 'Results Uploaded', value: '85', icon: Upload, color: 'bg-purple-500' },
    { label: 'Pending Uploads', value: '35', icon: FileText, color: 'bg-orange-500' },
  ]

  const recentCourses = [
    { code: 'CS401', name: 'Advanced Database Systems', students: 30, resultsUploaded: true },
    { code: 'CS402', name: 'Software Engineering', students: 28, resultsUploaded: true },
    { code: 'CS403', name: 'Computer Networks', students: 35, resultsUploaded: false },
    { code: 'CS404', name: 'Artificial Intelligence', students: 27, resultsUploaded: false },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Lecturer Dashboard</h1>
          <p className="text-gray-600">Welcome back!, {lecturerData.name}</p>
        </div>

        {/* Lecturer Info Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Department</p>
              <p className="text-lg font-semibold text-gray-900">{lecturerData.department}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Email</p>
              <p className="text-lg font-semibold text-gray-900">{lecturerData.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Academic Year</p>
              <p className="text-lg font-semibold text-gray-900">2023/2024</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* My Courses */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-regent-gold" />
              My Courses
            </h2>
            <div className="space-y-4">
              {recentCourses.map((course, index) => (
                <div key={index} className="border-2 rounded-lg p-4 hover:border-regent-gold transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{course.code}</h3>
                      <p className="text-gray-600 text-sm mb-2">{course.name}</p>
                      <p className="text-xs text-gray-500">Students: {course.students}</p>
                    </div>
                    {course.resultsUploaded ? (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                        Uploaded
                      </span>
                    ) : (
                      <span className="px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded">
                        Pending
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-regent-gold" />
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 gap-3">
              <Link
                href="/lecturer/upload-results"
                className="block p-4 border-2 border-gray-200 rounded-lg hover:border-regent-gold hover:bg-yellow-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Upload Results</span>
                  <Upload className="h-5 w-5 text-regent-gold" />
                </div>
              </Link>
              <a
                href="#"
                className="block p-4 border-2 border-gray-200 rounded-lg hover:border-regent-gold hover:bg-yellow-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">View Student Lists</span>
                  <Users className="h-5 w-5 text-regent-gold" />
                </div>
              </a>
              <a
                href="#"
                className="block p-4 border-2 border-gray-200 rounded-lg hover:border-regent-gold hover:bg-yellow-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Course Materials</span>
                  <FileText className="h-5 w-5 text-regent-gold" />
                </div>
              </a>
              <a
                href="#"
                className="block p-4 border-2 border-gray-200 rounded-lg hover:border-regent-gold hover:bg-yellow-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Attendance Records</span>
                  <Users className="h-5 w-5 text-regent-gold" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
