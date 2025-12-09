'use client'

import Navbar from '@/components/Navbar'
import { BookOpen, DollarSign, Award, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function StudentDashboard() {
  // Mock data - in real app, this would come from an API
  const studentData = {
    name: 'John Doe',
    studentId: 'RUCST/2020/001',
    program: 'BSc Computer Science',
    level: 'Level 400',
    semester: 'Second Semester',
    academicYear: '2023/2024',
  }

  const stats = [
    { label: 'Registered Courses', value: '6', icon: BookOpen, color: 'bg-blue-500' },
    { label: 'Outstanding Fees', value: '₵500.00', icon: DollarSign, color: 'bg-yellow-500' },
    { label: 'CWA', value: '3.75', icon: Award, color: 'bg-green-500' },
    { label: 'Resits', value: '2', icon: AlertCircle, color: 'bg-orange-500' },
  ]

  const recentActivities = [
    { action: 'Registered for Database Management', date: '2024-01-15', status: 'completed' },
    { action: 'Fee payment received', date: '2024-01-10', status: 'completed' },
    { action: 'Results published for Software Engineering', date: '2024-01-08', status: 'completed' },
    { action: 'hostel registration pending', date: '2024-01-05', status: 'pending' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Dashboard</h1>
          <p className="text-gray-600">Welcome back, {studentData.name}</p>
        </div>

        {/* Student Info Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Student ID</p>
              <p className="text-lg font-semibold text-gray-900">{studentData.studentId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Program</p>
              <p className="text-lg font-semibold text-gray-900">{studentData.program}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Level</p>
              <p className="text-lg font-semibold text-gray-900">{studentData.level}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Semester</p>
              <p className="text-lg font-semibold text-gray-900">{studentData.semester}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Academic Year</p>
              <p className="text-lg font-semibold text-gray-900">{studentData.academicYear}</p>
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
          {/* Recent Activities */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-regent-red" />
              Recent Activities
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 pb-4 border-b last:border-0">
                  {activity.status === 'completed' ? (
                    <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                  ) : (
                    <Clock className="h-5 w-5 text-yellow-500 mt-1" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{new Date(activity.date).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-regent-red" />
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 gap-3">
              <a
                href="/student/courses"
                className="block p-4 border-2 border-gray-200 rounded-lg hover:border-regent-red hover:bg-red-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Register Courses</span>
                  <BookOpen className="h-5 w-5 text-regent-red" />
                </div>
              </a>
              <a
                href="/student/fees"
                className="block p-4 border-2 border-gray-200 rounded-lg hover:border-regent-red hover:bg-red-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Check Fee Status</span>
                  <DollarSign className="h-5 w-5 text-regent-red" />
                </div>
              </a>
              <a
                href="/student/results"
                className="block p-4 border-2 border-gray-200 rounded-lg hover:border-regent-red hover:bg-red-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">View Results</span>
                  <Award className="h-5 w-5 text-regent-red" />
                </div>
              </a>
              <a
                href="/student/hostel"
                className="block p-4 border-2 border-gray-200 rounded-lg hover:border-regent-red hover:bg-red-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">hostel Registration</span>
                  <Calendar className="h-5 w-5 text-regent-red" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
