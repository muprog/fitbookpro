import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../utils/axios'

const AffiliateAnalytics = () => {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await api.get('/api/affiliates/analytics')
        setAnalytics(response.data.analytics)
      } catch (error) {
        console.error('Error fetching analytics:', error)
        if (error.response?.status === 401) {
          navigate('/affiliate-login')
        }
      } finally {
        setLoading(false)
      }
    }
    fetchAnalytics()
  }, [navigate])

  const handleLogout = async () => {
    try {
      await api.post('/api/auth/affiliate-logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      window.location.href = '/affiliate-login'
    }
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto'></div>
          <p className='mt-4 text-gray-600'>Loading analytics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gray-50 py-8'>
      <div className='max-w-6xl mx-auto px-4'>
        {/* Header */}
        <div className='flex flex-col md:flex-row md:items-center md:justify-between mb-8'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>
              Affiliate Analytics
            </h1>
            <p className='text-gray-600 mt-2'>
              Track your referrals and earnings
            </p>
          </div>
          <button
            onClick={handleLogout}
            className='mt-4 md:mt-0 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition'
          >
            Logout
          </button>
        </div>

        {/* Navigation */}
        <div className='flex gap-4 mb-8'>
          <Link
            to='/affiliate-dashboard'
            className='bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition'
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Key Metrics */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center'>
            <div className='text-2xl font-bold text-blue-600'>
              {analytics?.totalClicks || 0}
            </div>
            <div className='text-sm text-gray-600 mt-1'>Total Clicks</div>
          </div>

          <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center'>
            <div className='text-2xl font-bold text-green-600'>
              {analytics?.conversions || 0}
            </div>
            <div className='text-sm text-gray-600 mt-1'>Conversions</div>
          </div>

          <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center'>
            <div className='text-2xl font-bold text-purple-600'>
              {analytics?.conversionRate || 0}%
            </div>
            <div className='text-sm text-gray-600 mt-1'>Conversion Rate</div>
          </div>

          <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center'>
            <div className='text-2xl font-bold text-yellow-600'>
              ${analytics?.totalEarnings || 0}
            </div>
            <div className='text-sm text-gray-600 mt-1'>30-Day Earnings</div>
            <div className='text-xs text-gray-500 mt-1'>
              ${analytics?.allTimeEarnings || 0} all time
            </div>
          </div>
        </div>

        {/* Recent Conversions */}
        <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
          <h2 className='text-xl font-semibold text-gray-900 mb-4'>
            Recent Conversions
          </h2>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead>
                <tr className='border-b border-gray-200'>
                  <th className='text-left py-3 text-sm font-medium text-gray-600'>
                    Customer
                  </th>
                  <th className='text-left py-3 text-sm font-medium text-gray-600'>
                    Plan
                  </th>
                  <th className='text-left py-3 text-sm font-medium text-gray-600'>
                    Commission
                  </th>
                  <th className='text-left py-3 text-sm font-medium text-gray-600'>
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {analytics?.recentConversions?.map((conversion, index) => (
                  <tr key={index} className='border-b border-gray-100'>
                    <td className='py-4 text-sm text-gray-600'>
                      {conversion.customerEmail ||
                        `Customer ${conversion.customerId?.slice(-6)}`}
                    </td>
                    <td className='py-4'>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                          conversion.plan === 'elite'
                            ? 'bg-purple-100 text-purple-800'
                            : conversion.plan === 'premium'
                            ? 'bg-blue-100 text-blue-800'
                            : conversion.plan === 'pro'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {conversion.plan} Plan
                      </span>
                    </td>
                    <td className='py-4 text-sm font-semibold text-green-600'>
                      ${conversion.commission}
                    </td>
                    <td className='py-4 text-sm text-gray-600'>
                      {new Date(conversion.convertedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
                {(!analytics?.recentConversions ||
                  analytics.recentConversions.length === 0) && (
                  <tr>
                    <td colSpan='4' className='py-8 text-center text-gray-500'>
                      No conversions yet. Share your affiliate link to start
                      earning!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Referral Stats */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6'>
          <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              Performance Overview
            </h3>
            <div className='space-y-3'>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-600'>Total Referrals</span>
                <span className='text-sm font-medium'>
                  {analytics?.totalReferrals || 0}
                </span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-600'>Active Referrals</span>
                <span className='text-sm font-medium'>
                  {analytics?.activeReferrals || 0}
                </span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-600'>Conversion Rate</span>
                <span className='text-sm font-medium'>
                  {analytics?.conversionRate || 0}%
                </span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-600'>
                  Average Commission
                </span>
                <span className='text-sm font-medium'>
                  ${analytics?.averageCommission || 0}
                </span>
              </div>
            </div>
          </div>

          <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              Quick Stats
            </h3>
            <div className='space-y-2'>
              <p className='text-sm text-gray-600'>
                <strong>{analytics?.totalClicks || 0}</strong> total clicks on
                your links
              </p>
              <p className='text-sm text-gray-600'>
                <strong>{analytics?.conversions || 0}</strong> successful
                conversions
              </p>
              <p className='text-sm text-gray-600'>
                <strong>${analytics?.totalEarnings || 0}</strong> earned in last
                30 days
              </p>
              <p className='text-sm text-gray-600'>
                <strong>${analytics?.allTimeEarnings || 0}</strong> all-time
                earnings
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AffiliateAnalytics
