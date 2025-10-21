// components/AffiliateSettings.jsx
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/axios'

const AffiliateSettings = () => {
  const [paypalEmail, setPaypalEmail] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [affiliate, setAffiliate] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchAffiliateData()
  }, [])

  const fetchAffiliateData = async () => {
    try {
      const response = await api.get('/api/affiliates/profile')
      const affiliateData = response.data.affiliate
      setAffiliate(affiliateData)
      setPaypalEmail(affiliateData.paypalEmail)
    } catch (error) {
      console.error('Error fetching affiliate data:', error)
      setMessage({ type: 'error', text: 'Failed to load profile data' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!paypalEmail) {
      setMessage({ type: 'error', text: 'PayPal email is required' })
      return
    }

    try {
      setSaving(true)
      setMessage({ type: '', text: '' })

      const response = await api.put('/api/affiliates/paypal-email', {
        paypalEmail,
      })

      setMessage({
        type: 'success',
        text: response.data.message || 'PayPal email updated successfully!',
      })

      // Refresh data to get updated information
      fetchAffiliateData()
    } catch (error) {
      console.error('Error updating PayPal email:', error)
      setMessage({
        type: 'error',
        text: error.response?.data?.error || 'Failed to update PayPal email',
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className='min-h-screen bg-gray-50 py-8'>
      <div className='max-w-2xl mx-auto px-4'>
        {/* Header */}
        <div className='mb-8'>
          <div className='flex items-center justify-between'>
            <div>
              <h1 className='text-2xl font-bold text-gray-900'>
                Affiliate Settings
              </h1>
              <p className='text-gray-600'>Manage your payment information</p>
            </div>
            <button
              onClick={() => navigate('/affiliate-dashboard')}
              className='bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition'
            >
              Back to Dashboard
            </button>
          </div>
        </div>

        {/* Message Alert */}
        {message.text && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === 'success'
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
          <h2 className='text-xl font-semibold text-gray-900 mb-6'>
            Update PayPal Email
          </h2>

          <form onSubmit={handleSubmit}>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Current Account Email
                </label>
                <input
                  type='email'
                  value={affiliate?.email || ''}
                  disabled
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500'
                />
                <p className='text-sm text-gray-500 mt-1'>
                  Your account email (cannot be changed here)
                </p>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  PayPal Email for Payments *
                </label>
                <input
                  type='email'
                  value={paypalEmail}
                  onChange={(e) => setPaypalEmail(e.target.value)}
                  required
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                  placeholder='your-paypal@email.com'
                />
                <p className='text-sm text-gray-500 mt-1'>
                  We'll send commission payments to this PayPal address
                </p>
              </div>
            </div>

            <div className='mt-8 flex justify-end space-x-4'>
              <button
                type='button'
                onClick={() => navigate('/affiliate-dashboard')}
                className='px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition'
              >
                Cancel
              </button>
              <button
                type='submit'
                disabled={saving}
                className='bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {saving ? 'Updating...' : 'Update PayPal Email'}
              </button>
            </div>
          </form>
        </div>

        {/* Account Info Card */}
        <div className='mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6'>
          <h3 className='text-lg font-semibold text-gray-900 mb-4'>
            Account Information
          </h3>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <p className='text-sm text-gray-600'>Affiliate Code</p>
              <p className='text-sm font-mono text-gray-900 bg-gray-50 p-2 rounded mt-1'>
                {affiliate?.affiliateCode || 'Loading...'}
              </p>
            </div>
            <div>
              <p className='text-sm text-gray-600'>Status</p>
              <span className='inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1'>
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className='mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4'>
          <h3 className='text-sm font-semibold text-blue-800 mb-2'>
            Payment Information
          </h3>
          <ul className='text-sm text-blue-700 space-y-1'>
            <li>• Commission payments are sent to your PayPal email</li>
            <li>• Minimum payout amount: $15</li>
            <li>• Payments are processed monthly</li>
            <li>• Ensure your PayPal email is correct to receive payments</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default AffiliateSettings
