import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import axios from '../utils/axios'

export default function VerifyOtpPage() {
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  // Email passed from AuthPage
  const email = location.state?.email

  const handleVerify = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await axios.post('/api/auth/verify-otp', { email, otp })
      if (res.data.success) {
        // alert('Account verified successfully!')
        navigate('/auth') // Go back to login page
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid or expired OTP')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-gray-100 flex items-center justify-center px-4'>
      <div className='w-full max-w-md bg-white rounded-xl shadow-lg p-8'>
        <h2 className='text-2xl font-bold mb-6 text-center'>
          Verify Your Account
        </h2>

        {error && (
          <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm'>
            {error}
          </div>
        )}

        <form onSubmit={handleVerify} className='space-y-4'>
          <p className='text-sm text-gray-600'>
            We sent a 6-digit OTP to{' '}
            <span className='font-medium'>{email}</span>
          </p>

          <input
            type='text'
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            maxLength={6}
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
            placeholder='Enter OTP'
          />

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50'
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>

        <div className='mt-6 text-center'>
          <Link
            to='/auth'
            className='text-indigo-600 hover:text-indigo-800 text-sm'
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  )
}
