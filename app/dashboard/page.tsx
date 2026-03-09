'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, isAuthenticated, loading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  if (loading || !isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-text-secondary">Loading...</div>
      </div>
    )
  }

  return (
    <div className="py-12 bg-light min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary">Welcome back, {user.name}!</h1>
          <p className="text-text-secondary mt-2">Manage your account and subscriptions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Account Status</h3>
            <p className="text-3xl font-bold text-primary">Active</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Subscription</h3>
            <p className="text-3xl font-bold text-accent">Free</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Saved Articles</h3>
            <p className="text-3xl font-bold text-highlight">0</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Account Information</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-text-secondary">Name</label>
                <p className="text-text-primary">{user.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-text-secondary">Email</label>
                <p className="text-text-primary">{user.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-text-secondary">Role</label>
                <p className="text-text-primary capitalize">{user.role}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                href="/pricing"
                className="block w-full bg-primary text-white py-3 px-4 rounded-md text-center font-semibold hover:bg-primary/90 transition-colors"
              >
                Upgrade to Premium
              </Link>
              <Link
                href="/"
                className="block w-full bg-light text-text-primary py-3 px-4 rounded-md text-center font-semibold hover:bg-gray-200 transition-colors"
              >
                Browse Articles
              </Link>
              <button
                onClick={logout}
                className="block w-full bg-red-500 text-white py-3 px-4 rounded-md text-center font-semibold hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Saved Articles</h2>
          <p className="text-text-secondary">
            You haven't saved any articles yet. Start exploring our content and save articles
            to read later!
          </p>
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Billing History</h2>
          <p className="text-text-secondary">
            No billing history available. Subscribe to a premium plan to access exclusive content.
          </p>
        </div>
      </div>
    </div>
  )
}
