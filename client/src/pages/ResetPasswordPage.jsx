import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import axios from '../utils/axios'

export default function ResetPasswordPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const email = location.state?.email || ''

  const [otp, setOtp] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleReset = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await axios.post('/api/auth/reset-password', {
        email,
        otp,
        password,
      })

      if (res.data.success) {
        setSuccess('Password reset successfully!')
        setTimeout(() => {
          navigate('/auth')
        }, 1500)
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to reset password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 px-4'>
      <div className='bg-white p-8 rounded-xl shadow-md w-full max-w-md'>
        <h2 className='text-2xl font-bold mb-6 text-center'>Reset Password</h2>

        {error && <p className='text-red-600 text-sm mb-3'>{error}</p>}
        {success && <p className='text-green-600 text-sm mb-3'>{success}</p>}

        <form onSubmit={handleReset} className='space-y-4'>
          <input
            type='text'
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            placeholder='Enter OTP'
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500'
          />
          <input
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder='New Password'
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500'
          />
          <button
            type='submit'
            disabled={loading}
            className='w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50'
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

        <div className='mt-4 text-center'>
          <Link
            to='/login'
            className='text-indigo-600 hover:text-indigo-800 text-sm'
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  )
}
