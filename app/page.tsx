'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-green-50">
      {/* Navigation */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
            🌍 EcoTrack AI
          </h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/login')}>
              Sign In
            </Button>
            <Button onClick={() => router.push('/signup')} className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">Get Started</Button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            AI-Powered Sustainability Tracking
          </div>
          <h2 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Track Your Environmental Impact with <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">AI Guidance</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Build sustainable habits, monitor your carbon footprint, and receive personalized
            recommendations from our AI assistant to live more ecologically.
          </p>
          <Button size="lg" onClick={() => router.push('/signup')} className="text-lg bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
            Start Your Journey →
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all hover:scale-105 p-8 border border-gray-100">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Track Habits</h3>
            <p className="text-gray-600">
              Create and monitor sustainable habits across energy, water, waste, transport, and
              food categories. Watch your progress in real-time.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all hover:scale-105 p-8 border border-gray-100">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">AI Assistant</h3>
            <p className="text-gray-600">
              Get personalized suggestions and encouragement from our AI. Based on your habits and progress, receive actionable recommendations.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all hover:scale-105 p-8 border border-gray-100">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Measure Impact</h3>
            <p className="text-gray-600">
              See exactly how much CO₂ you&apos;ve saved with detailed analytics. Track your environmental victories and celebrate wins.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-emerald-600 rounded-lg text-white p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold">∞</p>
              <p className="text-emerald-100 mt-2">Users Worldwide</p>
            </div>
            <div>
              <p className="text-4xl font-bold">🌱</p>
              <p className="text-emerald-100 mt-2">Sustainable Habits</p>
            </div>
            <div>
              <p className="text-4xl font-bold">💚</p>
              <p className="text-emerald-100 mt-2">Better Future</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Make a Difference?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of people tracking their environmental impact and building a
            sustainable future.
          </p>
          <Button size="lg" onClick={() => router.push('/signup')}>
            Create Your Free Account
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600">
          <p>&copy; 2024 EcoTrack AI. Helping you build a sustainable future.</p>
        </div>
      </div>
    </div>
  )
}
