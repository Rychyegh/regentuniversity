'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { GraduationCap, User, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [userType, setUserType] = useState<'student' | 'lecturer'>('student')
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Mock credentials for demo purposes
  const mockCredentials = {
    student: [
      { username: 'RUCST/2020/001', password: 'student123', name: 'John Doe' },
      { username: 'student', password: 'student123', name: 'John Doe' },
    ],
    lecturer: [
      { username: 'lecturer@regent.edu', password: 'lecturer123', name: 'Dr. Jane Smith' },
      { username: 'lecturer', password: 'lecturer123', name: 'Dr. Jane Smith' },
    ],
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const validUser = mockCredentials[userType].find(
      user => user.username === credentials.username && user.password === credentials.password
    )

    if (validUser) {
      // Store user session using auth context
      const userSession = {
        type: userType,
        username: credentials.username,
        name: validUser.name,
        isAuthenticated: true,
      }
      login(userSession)
      
      // Redirect based on user type
      if (userType === 'student') {
        router.push('/student/dashboard')
      } else {
        router.push('/lecturer/dashboard')
      }
    } else {
      setError('Invalid username or password. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative h-24 w-24">
              <Image
                src="/logo-regent-sub.png"
                alt="Regent University Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-regent-red mb-2">
            Regent University
          </h1>
          <p className="text-lg text-gray-600 mb-1">
            College of Science and Technology
          </p>
          <p className="text-sm text-gray-500">Student & Lecturer Portal</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          {/* User Type Selection */}
          <div className="flex space-x-2 mb-6 bg-gray-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setUserType('student')}
              className={`flex-1 py-2 px-4 rounded-md font-semibold transition-colors ${
                userType === 'student'
                  ? 'bg-regent-red text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <GraduationCap className="h-5 w-5" />
                <span>Student</span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setUserType('lecturer')}
              className={`flex-1 py-2 px-4 rounded-md font-semibold transition-colors ${
                userType === 'lecturer'
                  ? 'bg-regent-gold text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <User className="h-5 w-5" />
                <span>Lecturer</span>
              </div>
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                {userType === 'student' ? 'Student ID / Username' : 'Email / Username'}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="username"
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  placeholder={userType === 'student' ? 'RUCST/2020/001' : 'lecturer@regent.edu'}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-red focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-regent-red focus:border-transparent"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-regent-red focus:ring-regent-red"
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-regent-red hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-lg font-semibold text-white transition-colors ${
                userType === 'student'
                  ? 'bg-regent-red hover:bg-red-700'
                  : 'bg-regent-gold hover:bg-yellow-600'
              } disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2`}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center mb-2">Demo Credentials:</p>
            <div className="bg-gray-50 rounded p-3 text-xs space-y-1">
              <p className="font-semibold text-gray-700">
                {userType === 'student' ? 'Student:' : 'Lecturer:'}
              </p>
              <p className="text-gray-600">
                Username: {userType === 'student' ? 'student' : 'lecturer'}
              </p>
              <p className="text-gray-600">Password: {userType === 'student' ? 'student123' : 'lecturer123'}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Regent University College of Science and Technology</p>
          <p className="text-xs mt-1">All rights reserved</p>
        </div>
      </div>
    </div>
  )
}

