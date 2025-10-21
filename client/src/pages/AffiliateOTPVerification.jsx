import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import axios from '../utils/axios'

const AffiliateOTPVerification = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [resendLoading, setResendLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const inputRefs = useRef([])
  const navigate = useNavigate()
  const location = useLocation()

  const email = location.state?.email

  useEffect(() => {
    if (!email) {
      navigate('/affiliate-signup')
    }
  }, [email, navigate])

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    const otpString = otp.join('')

    if (otpString.length !== 6) {
      setErrorMsg('Please enter the complete 6-digit OTP')
      setLoading(false)
      return
    }

    try {
      const response = await axios.post('/api/auth/verify-affiliate-otp', {
        email,
        otp: otpString,
      })

      if (response.data.success) {
        setSuccessMsg('Email verified successfully! Redirecting to login...')
        setTimeout(() => {
          navigate('/affiliate-login', {
            state: {
              message: 'Email verification successful! You can now login.',
            },
          })
        }, 2000)
      }
    } catch (err) {
      setErrorMsg(
        err.response?.data?.error ||
          'OTP verification failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleResendOTP = async () => {
    setResendLoading(true)
    setErrorMsg('')

    try {
      const response = await axios.post('/api/auth/resend-affiliate-otp', {
        email,
      })

      if (response.data.success) {
        setSuccessMsg('OTP resent successfully! Check your email.')
        setCountdown(60) // 60 seconds countdown
      }
    } catch (err) {
      setErrorMsg(
        err.response?.data?.error || 'Failed to resend OTP. Please try again.'
      )
    } finally {
      setResendLoading(false)
    }
  }

  // Canvas animation (same as signup page)
  useEffect(() => {
    const canvas = document.getElementById('particles-canvas')
    if (!canvas) return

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
        .fade-in {
          animation: fadeIn 0.8s ease-out both;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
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
        .otp-input {
          width: 3rem;
          height: 3rem;
          text-align: center;
          font-size: 1.5rem;
          border: 2px solid #d1d5db;
          border-radius: 0.5rem;
          margin: 0 0.25rem;
        }
        .otp-input:focus {
          border-color: #4f46e5;
          outline: none;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }
      `}</style>

      <canvas id='particles-canvas' />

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
          <h2 className='text-3xl font-bold mb-2 text-center text-indigo-700'>
            Verify Your Email
          </h2>
          <p className='text-gray-600 text-center mb-6'>
            We sent a 6-digit code to {email}
          </p>

          {location.state?.message && (
            <div className='mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded text-sm text-center'>
              {location.state.message}
            </div>
          )}

          {errorMsg && (
            <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm text-center'>
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className='mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded text-sm text-center'>
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-6'>
            <div className='flex justify-center space-x-2'>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type='text'
                  maxLength='1'
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className='otp-input'
                  required
                />
              ))}
            </div>

            <button
              type='submit'
              disabled={loading}
              className='w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium'
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </form>

          <div className='text-center mt-6'>
            <p className='text-sm text-gray-600'>
              Didn't receive the code?{' '}
              <button
                onClick={handleResendOTP}
                disabled={resendLoading || countdown > 0}
                className='text-indigo-600 hover:text-indigo-800 font-medium disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {resendLoading
                  ? 'Sending...'
                  : countdown > 0
                  ? `Resend in ${countdown}s`
                  : 'Resend OTP'}
              </button>
            </p>
          </div>

          <p className='text-center mt-4 text-sm text-gray-600'>
            <Link
              to='/affiliate-signup'
              className='text-indigo-600 hover:text-indigo-800 font-medium'
            >
              ← Back to Sign Up
            </Link>
          </p>
        </div>
      </div>
    </>
  )
}

export default AffiliateOTPVerification
