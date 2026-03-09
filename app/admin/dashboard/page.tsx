'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

export default function AdminDashboardPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (!loading && (!isAuthenticated || user?.role !== 'admin')) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, user, router])

  if (loading || !isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-text-secondary">Loading...</div>
      </div>
    )
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'articles', name: 'Articles', icon: '📝' },
    { id: 'users', name: 'Users', icon: '👥' },
    { id: 'subscriptions', name: 'Subscriptions', icon: '💳' },
    { id: 'categories', name: 'Categories', icon: '🏷️' },
    { id: 'analytics', name: 'Analytics', icon: '📈' },
  ]

  return (
    <div className="min-h-screen bg-light">
      <div className="bg-dark text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-300 mt-2">Manage your BizFin platform</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-6 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'articles' && <ArticlesTab />}
        {activeTab === 'users' && <UsersTab />}
        {activeTab === 'subscriptions' && <SubscriptionsTab />}
        {activeTab === 'categories' && <CategoriesTab />}
        {activeTab === 'analytics' && <AnalyticsTab />}
      </div>
    </div>
  )
}

function OverviewTab() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Articles" value="0" change="+0%" />
        <StatCard title="Total Users" value="0" change="+0%" />
        <StatCard title="Active Subscriptions" value="0" change="+0%" />
        <StatCard title="Monthly Revenue" value="$0" change="+0%" />
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-text-primary mb-4">Recent Activity</h2>
        <p className="text-text-secondary">No recent activity to display.</p>
      </div>
    </div>
  )
}

function ArticlesTab() {
  const [showingCreateForm, setShowingCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'markets',
    author: 'Admin',
    isPremium: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement article creation API
    alert('Article creation will be implemented with API')
    setShowingCreateForm(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Manage Articles</h2>
        <button
          onClick={() => setShowingCreateForm(!showingCreateForm)}
          className="bg-primary text-white px-4 py-2 rounded-md font-semibold hover:bg-primary/90"
        >
          {showingCreateForm ? 'Cancel' : '+ Create Article'}
        </button>
      </div>

      {showingCreateForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-xl font-bold text-text-primary mb-4">Create New Article</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Title</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Excerpt</label>
              <textarea
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Content</label>
              <textarea
                rows={6}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Category</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="markets">Markets</option>
                <option value="economy">Economy</option>
                <option value="companies">Companies</option>
                <option value="technology">Technology</option>
                <option value="opinion">Opinion</option>
                <option value="insights">Insights</option>
              </select>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isPremium"
                className="mr-2"
                checked={formData.isPremium}
                onChange={(e) => setFormData({ ...formData, isPremium: e.target.checked })}
              />
              <label htmlFor="isPremium" className="text-sm font-medium text-text-primary">
                Premium Content
              </label>
            </div>
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-md font-semibold hover:bg-primary/90"
            >
              Create Article
            </button>
          </form>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-text-primary mb-4">All Articles</h3>
        <p className="text-text-secondary">No articles found. Create your first article!</p>
      </div>
    </div>
  )
}

function UsersTab() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-text-primary mb-4">Registered Users</h2>
      <p className="text-text-secondary">No users registered yet.</p>
    </div>
  )
}

function SubscriptionsTab() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-text-primary mb-4">Active Subscriptions</h2>
      <p className="text-text-secondary">No active subscriptions.</p>
    </div>
  )
}

function CategoriesTab() {
  const categories = ['Markets', 'Economy', 'Companies', 'Technology', 'Opinion', 'Insights']

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-text-primary mb-4">Content Categories</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div key={category} className="border border-gray-200 p-4 rounded-md">
            <h3 className="font-semibold text-text-primary">{category}</h3>
            <p className="text-sm text-text-secondary mt-1">0 articles</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function AnalyticsTab() {
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-text-primary mb-4">Traffic Overview</h2>
          <p className="text-text-secondary">Analytics data will be displayed here.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-text-primary mb-4">Popular Articles</h2>
          <p className="text-text-secondary">Most viewed articles will be listed here.</p>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, change }: { title: string; value: string; change: string }) {
  const isPositive = change.startsWith('+')
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-sm font-medium text-text-secondary mb-2">{title}</h3>
      <p className="text-3xl font-bold text-text-primary mb-1">{value}</p>
      <p className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {change}
      </p>
    </div>
  )
}
