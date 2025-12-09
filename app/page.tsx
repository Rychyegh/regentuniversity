'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { GraduationCap, BookOpen, Users, ArrowRight, LogIn } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    // If user is already logged in, redirect to their dashboard
    if (user?.isAuthenticated) {
      if (user.type === 'student') {
        router.push('/student/dashboard')
      } else {
        router.push('/lecturer/dashboard')
      }
    }
  }, [user, router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Regent University Portal
          </h2>
          <p className="text-xl text-gray-600">
            Access your academic resources and manage your university experience
          </p>
        </div>

        {/* Login Prompt */}
        <div className="max-w-2xl mx-auto mb-12">
          <Link
            href="/login"
            className="flex items-center justify-center space-x-3 bg-regent-red text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg"
          >
            <LogIn className="h-6 w-6" />
            <span>Login to Access Portal</span>
          </Link>
        </div>

        {/* Portal Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Student Portal Card */}
          <div className="group bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-regent-red">
            <div className="p-8">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-regent-red rounded-full p-4 group-hover:scale-110 transition-transform">
                  <GraduationCap className="h-12 w-12 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Student Portal
              </h3>
              <ul className="space-y-3 text-gray-600 mb-6">
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-red" />
                  Course Registration
                </li>
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-red" />
                  Resit Registration
                </li>
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-red" />
                  hostel Registration
                </li>
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-red" />
                  Fee Payment Status
                </li>
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-red" />
                  View Results
                </li>
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-red" />
                  Graduation List
                </li>
              </ul>
              <div className="flex items-center justify-center text-regent-red font-semibold">
                Login to Access
                <ArrowRight className="h-5 w-5 ml-2" />
              </div>
            </div>
          </div>

          {/* Lecturer Portal Card */}
          <div className="group bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-regent-gold">
            <div className="p-8">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-regent-gold rounded-full p-4 group-hover:scale-110 transition-transform">
                  <Users className="h-12 w-12 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Lecturer Portal
              </h3>
              <ul className="space-y-3 text-gray-600 mb-6">
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-gold" />
                  Dashboard Overview
                </li>
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-gold" />
                  Upload Student Results
                </li>
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-gold" />
                  Manage Courses
                </li>
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-3 text-regent-gold" />
                  View Students
                </li>
              </ul>
              <div className="flex items-center justify-center text-regent-gold font-semibold">
                Login to Access
                <ArrowRight className="h-5 w-5 ml-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-gray-600">
          <p>© {new Date().getFullYear()} Regent University College of Science and Technology</p>
          <p className="text-sm mt-2">All rights reserved</p>
        </div>
      </div>
    </div>
  )
}
