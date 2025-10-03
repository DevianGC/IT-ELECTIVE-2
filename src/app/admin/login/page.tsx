'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Shield, Hospital, Building2 } from 'lucide-react'

export default function AdminLogin() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    role: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Login failed')
      }

      const { user } = await response.json()
      
      // Redirect based on role
      if (user.role === 'CITY_HEALTH_OFFICE') {
        router.push('/admin/analytics')
      } else {
        router.push('/admin/dashboard')
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Login failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blood-50 to-white flex items-center justify-center py-12">
      <div className="max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blood-700 mb-4">
            Admin Login
          </h1>
          <p className="text-gray-600">
            Access the BloodConnect management system
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role *
              </label>
              <select
                required
                value={credentials.role}
                onChange={(e) => setCredentials({ ...credentials, role: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blood-500"
              >
                <option value="">Select Role</option>
                <option value="ADMIN">System Administrator</option>
                <option value="HOSPITAL_STAFF">Hospital Staff</option>
                <option value="CITY_HEALTH_OFFICE">City Health Office</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blood-500"
                placeholder="your-email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password *
              </label>
              <input
                type="password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blood-500"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blood-600 text-white py-3 px-4 rounded-md hover:bg-blood-700 focus:outline-none focus:ring-2 focus:ring-blood-500 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-4">Role Descriptions:</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-blood-600 mt-0.5" />
                <div>
                  <p className="font-medium">System Administrator</p>
                  <p className="text-gray-600">Full system access and user management</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Hospital className="w-4 h-4 text-blood-600 mt-0.5" />
                <div>
                  <p className="font-medium">Hospital Staff</p>
                  <p className="text-gray-600">Create blood requests and manage hospital donors</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Building2 className="w-4 h-4 text-blood-600 mt-0.5" />
                <div>
                  <p className="font-medium">City Health Office</p>
                  <p className="text-gray-600">Analytics dashboard and city-wide oversight</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="text-blood-600 hover:text-blood-700 underline text-sm">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}