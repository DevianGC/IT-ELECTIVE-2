import { Heart, MapPin, Users, Shield, Activity, Mail } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blood-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-blood-700 mb-4">
            BloodConnect Olongapo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Centralized blood donor communication system connecting donors, hospitals, and the City Health Office. 
            Saving lives through efficient emergency blood donation coordination.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
            <Heart className="w-12 h-12 text-blood-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Donor Registration</h3>
            <p className="text-gray-600">Join our centralized donor database with blood typing and location tracking.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
            <Mail className="w-12 h-12 text-blood-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Emergency Alerts</h3>
            <p className="text-gray-600">Receive instant email notifications when your blood type is urgently needed.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
            <Activity className="w-12 h-12 text-blood-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Real-time Analytics</h3>
            <p className="text-gray-600">City Health Office dashboard with donor statistics and availability tracking.</p>
          </div>
        </div>

        {/* Key Features Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-blood-700 text-center mb-8">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Users className="w-6 h-6 text-blood-600" />
                <span>Donor registration and blood typing database</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-6 h-6 text-blood-600" />
                <span>Hospital request logging system</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-6 h-6 text-blood-600" />
                <span>Email alerts to matching donors</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Heart className="w-6 h-6 text-blood-600" />
                <span>Donor self-update portal for contact info</span>
              </div>
              <div className="flex items-center space-x-3">
                <Activity className="w-6 h-6 text-blood-600" />
                <span>Real-time analytics dashboard</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-blood-600" />
                <span>Philippine Data Privacy Act compliant</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center space-y-4">
          <div className="space-x-4">
            <Link href="/donor/register" className="inline-block bg-blood-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blood-700 transition-colors">
              Register as Donor
            </Link>
            <Link href="/admin/login" className="inline-block border-2 border-blood-600 text-blood-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blood-50 transition-colors">
              Hospital/Admin Login
            </Link>
          </div>
          <div>
            <Link href="/donor/portal" className="inline-block text-blood-600 underline hover:text-blood-700">
              Donor Portal - Update Your Information
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
