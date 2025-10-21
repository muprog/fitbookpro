import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from '../utils/axios'

const AffiliateResetPassword = () => {
  const [form, setForm] = useState({
    email: '',
    otp: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [otpSent, setOtpSent] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const canvasRef = useRef(null)

  // Pre-fill email if coming from forgot password
  useEffect(() => {
    if (location.state?.email) {
      setForm((prev) => ({ ...prev, email: location.state.email }))
      setOtpSent(true)
    }
  }, [location.state])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleResendOTP = async () => {
    setLoading(true)
    setMessage(null)

    try {
      const response = await axios.post('/api/auth/affiliate-forgot-password', {
        email: form.email,
      })

      if (response.data.success) {
        setMessage({ type: 'success', text: 'New OTP sent to your email!' })
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text:
          err.response?.data?.error ||
          'Failed to resend OTP. Please try again.',
      })
    }

    setLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    if (!form.email || !form.otp || !form.password || !form.confirmPassword) {
      setMessage({ type: 'error', text: 'All fields are required.' })
      setLoading(false)
      return
    }

    if (form.password !== form.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match.' })
      setLoading(false)
      return
    }

    if (form.password.length < 6) {
      setMessage({
        type: 'error',
        text: 'Password must be at least 6 characters long.',
      })
      setLoading(false)
      return
    }

    try {
      const response = await axios.post('/api/auth/affiliate-reset-password', {
        email: form.email,
        otp: form.otp,
        password: form.password,
      })

      if (response.data.success) {
        setMessage({
          type: 'success',
          text: 'Password reset successfully! Redirecting to login...',
        })
        setTimeout(() => {
          navigate('/affiliate-login')
        }, 2000)
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text:
          err.response?.data?.error ||
          'Failed to reset password. Please try again.',
      })
    }

    setLoading(false)
  }

  // Password match indicator
  const passwordsMatch = form.password === form.confirmPassword
  const showPasswordMatch = form.confirmPassword.length > 0

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = window.innerWidth
    let height = window.innerHeight
    canvas.width = width
    canvas.height = height

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
    }))

    function animate() {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
        p.x += p.dx
        p.y += p.dy
        if (p.x < 0 || p.x > width) p.dx *= -1
        if (p.y < 0 || p.y > height) p.dy *= -1
      })
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      <style>{`
        .gradient-bg {
          background: linear-gradient(270deg, #0f172a, #1e3a8a, #2563eb, #7c3aed, #0f172a);
          background-size: 1000% 1000%;
          animation: gradientShift 15s ease infinite;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .fade-in {
          animation: fadeIn 0.8s ease-out both;
        }

        canvas {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 0;
          pointer-events: none;
        }

        .back-home-link {
          position: fixed;
          top: 1rem;
          right: 1rem;
          background: rgba(255 255 255 / 0.2);
          color: #d0d7ff;
          padding: 0.6rem 1.2rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 700;
          text-decoration: none;
          transition: background-color 0.3s ease, color 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          z-index: 20;
        }

        .back-home-link:hover {
          background: rgba(255 255 255 / 0.4);
          color: white;
        }

        .back-home-link svg {
          width: 16px;
          height: 16px;
          stroke-width: 2;
          stroke: currentColor;
          flex-shrink: 0;
        }
      `}</style>

      <canvas ref={canvasRef} />

      <div className='min-h-screen flex items-center justify-center px-4 gradient-bg relative z-10'>
        <Link to='/' className='back-home-link' aria-label='Go back to Home'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M15 19l-7-7 7-7'
            />
          </svg>
          Back to Home
        </Link>

        <div className='bg-white max-w-md w-full p-8 rounded-xl shadow-2xl fade-in'>
          <h1 className='text-3xl font-bold mb-2 text-center text-indigo-700'>
            Reset Password
          </h1>
          <p className='text-gray-600 text-center mb-6'>
            Enter your email, OTP, and new password
          </p>

          {message && (
            <div
              className={`mb-4 p-3 rounded text-sm ${
                message.type === 'error'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-green-100 text-green-700'
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <label
                htmlFor='email'
                className='block font-medium mb-1 text-gray-700'
              >
                Email Address
              </label>
              <input
                id='email'
                name='email'
                type='email'
                value={form.email}
                onChange={handleChange}
                className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
                placeholder='Enter your email'
                required
              />
            </div>

            <div>
              <label
                htmlFor='otp'
                className='block font-medium mb-1 text-gray-700'
              >
                OTP Code
              </label>
              <input
                id='otp'
                name='otp'
                type='text'
                value={form.otp}
                onChange={handleChange}
                className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
                placeholder='Enter 6-digit OTP'
                maxLength='6'
                required
              />
              <div className='text-right mt-1'>
                <button
                  type='button'
                  onClick={handleResendOTP}
                  disabled={loading || !form.email}
                  className='text-sm text-indigo-600 hover:text-indigo-800 font-medium disabled:opacity-50'
                >
                  Resend OTP
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor='password'
                className='block font-medium mb-1 text-gray-700'
              >
                New Password
              </label>
              <input
                id='password'
                name='password'
                type='password'
                value={form.password}
                onChange={handleChange}
                className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
                placeholder='Enter new password'
                minLength='6'
                required
              />
            </div>

            <div>
              <label
                htmlFor='confirmPassword'
                className='block font-medium mb-1 text-gray-700'
              >
                Confirm New Password
              </label>
              <input
                id='confirmPassword'
                name='confirmPassword'
                type='password'
                value={form.confirmPassword}
                onChange={handleChange}
                className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                  showPasswordMatch && !passwordsMatch
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
                placeholder='Confirm new password'
                minLength='6'
                required
              />
              {showPasswordMatch && (
                <p
                  className={`text-xs mt-1 ${
                    passwordsMatch ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {passwordsMatch
                    ? '✓ Passwords match'
                    : '✗ Passwords do not match'}
                </p>
              )}
            </div>

            <button
              type='submit'
              disabled={loading}
              className='w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium'
            >
              {loading ? (
                <span className='flex items-center justify-center'>
                  <svg
                    className='animate-spin -ml-1 mr-3 h-5 w-5 text-white'
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                  >
                    <circle
                      className='opacity-25'
                      cx='12'
                      cy='12'
                      r='10'
                      stroke='currentColor'
                      strokeWidth='4'
                    ></circle>
                    <path
                      className='opacity-75'
                      fill='currentColor'
                      d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                    ></path>
                  </svg>
                  Resetting...
                </span>
              ) : (
                'Reset Password'
              )}
            </button>
          </form>

          <p className='text-center mt-4 text-sm text-gray-600'>
            <Link
              to='/affiliate-login'
              className='text-indigo-600 hover:text-indigo-800 font-medium transition'
            >
              ← Back to Login
            </Link>
          </p>
        </div>
      </div>
    </>
  )
}

export default AffiliateResetPassword
