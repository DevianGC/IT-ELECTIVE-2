'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Heart, Mail, User, Calendar, MapPin, Phone } from 'lucide-react'
import { BloodType, BLOOD_TYPE_LABELS, OLONGAPO_BARANGAYS } from '@/lib/types'

interface DonorInfo {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string
  address: string
  barangay: string
  bloodType: BloodType
  birthDate: string
  lastDonation: string | null
  isEligible: boolean
  isActive: boolean
  emailOptIn: boolean
}

export default function DonorPortal() {
  const [donor, setDonor] = useState<DonorInfo | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')

  const [editData, setEditData] = useState({
    phone: '',
    address: '',
    barangay: '',
    lastDonation: '',
    emailOptIn: true
  })

  useEffect(() => {
    loadDonor()
  }, [])

  const loadDonor = async () => {
    if (!email) return
    
    try {
      const response = await fetch(`/api/donors/${encodeURIComponent(email)}`)
      if (response.ok) {
        const donorData = await response.json()
        setDonor(donorData)
        setEditData({
          phone: donorData.phone,
          address: donorData.address,
          barangay: donorData.barangay,
          lastDonation: donorData.lastDonation || '',
          emailOptIn: donorData.emailOptIn
        })
      } else {
        setError('Donor not found. Please check your email address.')
      }
    } catch (error) {
      setError('Failed to load donor information')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      loadDonor()
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    setError('')
    setMessage('')

    try {
      const response = await fetch(`/api/donors/${donor!.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editData),
      })

      if (!response.ok) {
        throw new Error('Failed to update information')
      }

      const updatedDonor = await response.json()
      setDonor(updatedDonor)
      setIsEditing(false)
      setMessage('Information updated successfully!')
    } catch (error) {
      setError('Failed to update information')
    } finally {
      setIsSaving(false)
    }
  }

  const getEligibilityInfo = (lastDonation: string | null) => {
    if (!lastDonation) return { eligible: true, message: 'No previous donation recorded' }
    
    const lastDonationDate = new Date(lastDonation)
    const daysSince = Math.floor((Date.now() - lastDonationDate.getTime()) / (1000 * 60 * 60 * 24))
    
    if (daysSince >= 56) {
      return { eligible: true, message: `Eligible to donate (${daysSince} days since last donation)` }
    } else {
      const daysUntilEligible = 56 - daysSince
      return { eligible: false, message: `Eligible in ${daysUntilEligible} days` }
    }
  }

  if (!donor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blood-50 to-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-blood-700 mb-4">
                Donor Portal
              </h1>
              <p className="text-gray-600">
                Access your donor information and update your details
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <form onSubmit={handleEmailSubmit}>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enter your registered email address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your-email@example.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blood-500"
                  />
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blood-600 text-white py-3 px-4 rounded-md hover:bg-blood-700 focus:outline-none focus:ring-2 focus:ring-blood-500 disabled:opacity-50 font-semibold"
                >
                  {isLoading ? 'Loading...' : 'Access Portal'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-600 text-sm">
                  Not registered yet?{' '}
                  <Link href="/donor/register" className="text-blood-600 hover:text-blood-700 underline">
                    Register as a donor
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const eligibilityInfo = getEligibilityInfo(donor.lastDonation)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blood-50 to-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blood-700 mb-4">
              Welcome, {donor.firstName}!
            </h1>
            <p className="text-gray-600">
              Manage your donor profile and track your donation history
            </p>
          </div>

          {message && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6">
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Information */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Profile Information</h2>
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="bg-blood-600 text-white px-4 py-2 rounded-md hover:bg-blood-700 transition-colors"
                    >
                      Edit Profile
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <User className="w-5 h-5 text-blood-600" />
                      <div>
                        <p className="text-sm text-gray-500">Full Name</p>
                        <p className="font-semibold">{donor.firstName} {donor.lastName}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-blood-600" />
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-semibold">{donor.email}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-blood-600" />
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        {isEditing ? (
                          <input
                            type="tel"
                            value={editData.phone}
                            onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                            className="font-semibold bg-gray-50 border border-gray-300 rounded px-2 py-1"
                          />
                        ) : (
                          <p className="font-semibold">{donor.phone}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Heart className="w-5 h-5 text-blood-600" />
                      <div>
                        <p className="text-sm text-gray-500">Blood Type</p>
                        <p className="font-semibold text-blood-600 text-lg">
                          {BLOOD_TYPE_LABELS[donor.bloodType]}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-blood-600 mt-1" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">Address</p>
                      {isEditing ? (
                        <div className="space-y-2">
                          <textarea
                            value={editData.address}
                            onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                            rows={2}
                            className="w-full font-semibold bg-gray-50 border border-gray-300 rounded px-2 py-1"
                          />
                          <select
                            value={editData.barangay}
                            onChange={(e) => setEditData({ ...editData, barangay: e.target.value })}
                            className="w-full font-semibold bg-gray-50 border border-gray-300 rounded px-2 py-1"
                          >
                            {OLONGAPO_BARANGAYS.map((barangay) => (
                              <option key={barangay} value={barangay}>
                                {barangay}
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : (
                        <div>
                          <p className="font-semibold">{donor.address}</p>
                          <p className="text-sm text-gray-600">{donor.barangay}, Olongapo City</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-blood-600" />
                    <div>
                      <p className="text-sm text-gray-500">Last Donation</p>
                      {isEditing ? (
                        <input
                          type="date"
                          value={editData.lastDonation}
                          onChange={(e) => setEditData({ ...editData, lastDonation: e.target.value })}
                          className="font-semibold bg-gray-50 border border-gray-300 rounded px-2 py-1"
                        />
                      ) : (
                        <p className="font-semibold">
                          {donor.lastDonation ? new Date(donor.lastDonation).toLocaleDateString() : 'No previous donation'}
                        </p>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="emailOptIn"
                        checked={editData.emailOptIn}
                        onChange={(e) => setEditData({ ...editData, emailOptIn: e.target.checked })}
                        className="h-4 w-4 text-blood-600 focus:ring-blood-500 border-gray-300 rounded"
                      />
                      <label htmlFor="emailOptIn" className="text-sm text-gray-700">
                        Receive emergency email alerts for blood donation requests
                      </label>
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="flex space-x-4 mt-6 pt-6 border-t">
                    <button
                      onClick={handleSave}
                      disabled={isSaving}
                      className="bg-blood-600 text-white px-6 py-2 rounded-md hover:bg-blood-700 disabled:opacity-50 font-semibold"
                    >
                      {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      onClick={() => {
                        setIsEditing(false)
                        setEditData({
                          phone: donor.phone,
                          address: donor.address,
                          barangay: donor.barangay,
                          lastDonation: donor.lastDonation || '',
                          emailOptIn: donor.emailOptIn
                        })
                      }}
                      className="border border-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Status & Quick Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Donation Status</h3>
                <div className={`p-4 rounded-lg ${eligibilityInfo.eligible ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className={`w-3 h-3 rounded-full ${eligibilityInfo.eligible ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                    <span className="font-semibold text-gray-800">
                      {eligibilityInfo.eligible ? 'Eligible to Donate' : 'Not Eligible Yet'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{eligibilityInfo.message}</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Blood Type Compatibility</h3>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blood-600 mb-2">
                    {BLOOD_TYPE_LABELS[donor.bloodType]}
                  </div>
                  <p className="text-sm text-gray-600">Your Blood Type</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link
                    href="/"
                    className="block w-full text-center bg-blood-600 text-white py-2 px-4 rounded-md hover:bg-blood-700 transition-colors"
                  >
                    Back to Home
                  </Link>
                  <a
                    href="mailto:bloodconnect@olongapo.gov.ph"
                    className="block w-full text-center border border-blood-600 text-blood-600 py-2 px-4 rounded-md hover:bg-blood-50 transition-colors"
                  >
                    Contact Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}