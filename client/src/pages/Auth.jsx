// import { useEffect, useState } from 'react'
// import { useNavigate, Link, useSearchParams } from 'react-router-dom'
// import axios from '../utils/axios'

// export default function AuthPage() {
//   const [otpMode, setOtpMode] = useState(false)
//   const [otp, setOtp] = useState('')
//   const [googleLoading, setGoogleLoading] = useState(false) // ← Add this line
//   const navigate = useNavigate()
//   const [isLogin, setIsLogin] = useState(true)
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     confirmPassword: '',
//     name: '',
//   })
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   useEffect(() => {
//     const checkGoogleAuth = async () => {
//       try {
//         console.log(
//           '🔐 Dashboard: Checking authentication after Google OAuth...'
//         )
//         const response = await axios.get('/api/auth/me')
//         console.log('🔐 Dashboard: Auth response:', response.data)

//         if (response.data.authenticated) {
//           console.log('✅ Dashboard: User authenticated')
//           setUser(response.data.user)
//         } else {
//           console.log(
//             '❌ Dashboard: User not authenticated, redirecting to login'
//           )
//           navigate('/auth')
//         }
//       } catch (error) {
//         console.error('💥 Dashboard: Auth check failed:', error)
//         navigate('/auth')
//       }
//     }

//     checkGoogleAuth()
//   }, [navigate])

//   const [searchParams] = useSearchParams()

//   useEffect(() => {
//     const error = searchParams.get('error')
//     const email = searchParams.get('email')

//     if (error) {
//       switch (error) {
//         case 'google_auth_failed':
//           setError('Google authentication failed. Please try again.')
//           break
//         case 'manual_registration_exists':
//           setError(
//             `This email (${
//               email || 'address'
//             }) is already registered with email and password. Please sign in with your password instead.`
//           )
//           break
//         case 'auth_failed':
//           setError('Authentication failed. Please try again.')
//           break
//         default:
//           setError('An error occurred during authentication.')
//       }
//     }
//   }, [searchParams])

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     })
//     setError('')
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')

//     try {
//       if (!isLogin && formData.password !== formData.confirmPassword) {
//         setError('Passwords do not match')
//         setLoading(false)
//         return
//       }

//       const backendData = { ...formData }
//       delete backendData.confirmPassword

//       const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register'
//       console.log('🚀 STEP 1: Making login request to:', endpoint)
//       console.log('📧 Email:', backendData.email)

//       const response = await axios.post(endpoint, backendData)
//       console.log('✅ STEP 2: Login API response:', response.data)

//       if (response.data.success) {
//         if (isLogin) {
//           console.log('🔐 STEP 3: Login successful, starting verification...')
//           await verifyAuthentication()
//         } else {
//           navigate('/verify-otp', { state: { email: formData.email } })
//         }
//       }
//     } catch (err) {
//       console.error('❌ STEP 4: Login request failed:', err)
//       console.error('❌ Error details:', err.response?.data)
//       setError(err.response?.data?.error || 'Authentication failed')
//     } finally {
//       setLoading(false)
//     }
//   }

//   // const handleGoogleLogin = () => {
//   //   window.location.href = `${import.meta.env.VITE_API_URL}/api/auth/google`
//   // }
//   const handleGoogleLogin = () => {
//     setGoogleLoading(true)
//     setError('')
//     // This will redirect to Google OAuth
//     window.location.href = `${import.meta.env.VITE_API_URL}/api/auth/google`
//   }

//   const verifyAuthentication = async () => {
//     try {
//       console.log('⏳ STEP 3a: Waiting for cookie to be set...')
//       // Wait for cookie to be set
//       await new Promise((resolve) => setTimeout(resolve, 1000))

//       console.log('🔍 STEP 3b: Checking authentication status...')
//       // Check if we're actually authenticated
//       const authResponse = await axios.get('/api/auth/me')
//       console.log('📡 STEP 3c: Auth check response:', authResponse.data)

//       if (authResponse.data.authenticated) {
//         console.log(
//           '🎉 STEP 3d: Authentication verified, redirecting to dashboard!'
//         )
//         navigate('/dashboard')
//       } else {
//         console.log('❌ STEP 3e: Auth check failed - user not authenticated')
//         setError('Login failed - please try again')
//       }
//     } catch (error) {
//       console.error('💥 STEP 3f: Auth verification failed:', error)
//       console.error('💥 Error response:', error.response?.data)
//       setError('Failed to verify authentication')
//     }
//   }

//   return (
//     <div className='min-h-screen bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center px-4 py-12 relative'>
//       {/* Back to Home outside the box */}
//       <Link
//         to='/'
//         className='absolute top-6 right-6 text-white bg-indigo-700 hover:bg-indigo-800 font-semibold px-4 py-2 rounded shadow-lg transition'
//       >
//         &larr; Back to Home
//       </Link>

//       <div className='w-full max-w-md bg-white rounded-xl shadow-2xl p-8'>
//         <h2 className='text-3xl font-bold text-center text-gray-800 mb-6'>
//           {isLogin ? 'Sign In to Your Account' : 'Create Your Account'}
//         </h2>

//         {/* Error Message */}
//         {error && (
//           <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm'>
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className='space-y-4'>
//           {/* Name field - only for registration */}
//           {!isLogin && (
//             <div>
//               <label
//                 htmlFor='name'
//                 className='block text-sm font-medium text-gray-700 mb-1'
//               >
//                 Full Name
//               </label>
//               <input
//                 type='text'
//                 id='name'
//                 name='name'
//                 value={formData.name}
//                 onChange={handleChange}
//                 required={!isLogin}
//                 className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
//                 placeholder='Enter your full name'
//               />
//             </div>
//           )}

//           {/* Email field */}
//           <div>
//             <label
//               htmlFor='email'
//               className='block text-sm font-medium text-gray-700 mb-1'
//             >
//               Email Address
//             </label>
//             <input
//               type='email'
//               id='email'
//               name='email'
//               value={formData.email}
//               onChange={handleChange}
//               required
//               className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
//               placeholder='Enter your email'
//             />
//           </div>

//           {/* Password field */}
//           <div>
//             <label
//               htmlFor='password'
//               className='block text-sm font-medium text-gray-700 mb-1'
//             >
//               Password
//             </label>
//             <input
//               type='password'
//               id='password'
//               name='password'
//               value={formData.password}
//               onChange={handleChange}
//               required
//               minLength='6'
//               className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
//               placeholder='Enter your password'
//             />
//           </div>

//           {/* Confirm Password field - only for registration */}
//           {!isLogin && (
//             <div>
//               <label
//                 htmlFor='confirmPassword'
//                 className='block text-sm font-medium text-gray-700 mb-1'
//               >
//                 Confirm Password
//               </label>
//               <input
//                 type='password'
//                 id='confirmPassword'
//                 name='confirmPassword'
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 required={!isLogin}
//                 minLength='6'
//                 className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
//                   formData.confirmPassword &&
//                   formData.password !== formData.confirmPassword
//                     ? 'border-red-500'
//                     : 'border-gray-300'
//                 }`}
//                 placeholder='Confirm your password'
//               />
//               {/* Password match indicator */}
//               {formData.confirmPassword && (
//                 <p
//                   className={`text-xs mt-1 ${
//                     formData.password === formData.confirmPassword
//                       ? 'text-green-600'
//                       : 'text-red-600'
//                   }`}
//                 >
//                   {formData.password === formData.confirmPassword
//                     ? '✓ Passwords match'
//                     : '✗ Passwords do not match'}
//                 </p>
//               )}
//             </div>
//           )}

//           {/* Submit button */}
//           <button
//             type='submit'
//             disabled={loading}
//             className='w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium'
//           >
//             {loading ? (
//               <span className='flex items-center justify-center'>
//                 <svg
//                   className='animate-spin -ml-1 mr-3 h-5 w-5 text-white'
//                   xmlns='http://www.w3.org/2000/svg'
//                   fill='none'
//                   viewBox='0 0 24 24'
//                 >
//                   <circle
//                     className='opacity-25'
//                     cx='12'
//                     cy='12'
//                     r='10'
//                     stroke='currentColor'
//                     strokeWidth='4'
//                   ></circle>
//                   <path
//                     className='opacity-75'
//                     fill='currentColor'
//                     d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
//                   ></path>
//                 </svg>
//                 Processing...
//               </span>
//             ) : isLogin ? (
//               'Sign In'
//             ) : (
//               'Create Account'
//             )}
//           </button>
//         </form>

//         {/* Divider */}
//         <div className='mt-6 relative'>
//           <div className='absolute inset-0 flex items-center'>
//             <div className='w-full border-t border-gray-300'></div>
//           </div>
//           <div className='relative flex justify-center text-sm'>
//             <span className='px-2 bg-white text-gray-500'>
//               Or continue with
//             </span>
//           </div>
//         </div>

//         {/* Google OAuth Button */}
//         {/* <div className='mt-4'>
//           <button
//             onClick={handleGoogleLogin}
//             className='w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 flex items-center justify-center transition font-medium'
//           >
//             <svg className='w-5 h-5 mr-3' viewBox='0 0 24 24'>
//               <path
//                 fill='#4285F4'
//                 d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
//               />
//               <path
//                 fill='#34A853'
//                 d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
//               />
//               <path
//                 fill='#FBBC05'
//                 d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
//               />
//               <path
//                 fill='#EA4335'
//                 d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
//               />
//             </svg>
//             Continue with Google
//           </button>
//         </div> */}
//         {/* Google OAuth Button */}
//         <div className='mt-4'>
//           <button
//             onClick={handleGoogleLogin}
//             disabled={googleLoading} // ← Add this
//             className='w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition font-medium' // ← Add disabled styles
//           >
//             {googleLoading ? ( // ← Add loading state
//               <span className='flex items-center justify-center'>
//                 <svg
//                   className='animate-spin -ml-1 mr-3 h-5 w-5 text-gray-700'
//                   xmlns='http://www.w3.org/2000/svg'
//                   fill='none'
//                   viewBox='0 0 24 24'
//                 >
//                   <circle
//                     className='opacity-25'
//                     cx='12'
//                     cy='12'
//                     r='10'
//                     stroke='currentColor'
//                     strokeWidth='4'
//                   ></circle>
//                   <path
//                     className='opacity-75'
//                     fill='currentColor'
//                     d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
//                   ></path>
//                 </svg>
//                 Redirecting to Google...
//               </span>
//             ) : (
//               <>
//                 <svg className='w-5 h-5 mr-3' viewBox='0 0 24 24'>
//                   <path
//                     fill='#4285F4'
//                     d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
//                   />
//                   <path
//                     fill='#34A853'
//                     d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
//                   />
//                   <path
//                     fill='#FBBC05'
//                     d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
//                   />
//                   <path
//                     fill='#EA4335'
//                     d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
//                   />
//                 </svg>
//                 Continue with Google
//               </>
//             )}
//           </button>
//         </div>

//         {/* Toggle between login/signup */}
//         <div className='mt-6 text-center'>
//           <button
//             type='button'
//             onClick={() => {
//               setIsLogin(!isLogin)
//               setError('')
//               // Reset confirm password when toggling
//               setFormData((prev) => ({ ...prev, confirmPassword: '' }))
//             }}
//             className='text-indigo-600 hover:text-indigo-800 font-medium transition'
//           >
//             {isLogin
//               ? "Don't have an account? Sign up"
//               : 'Already have an account? Sign in'}
//           </button>
//           {isLogin && (
//             <div className='text-right mt-2'>
//               <button
//                 type='button'
//                 onClick={() => navigate('/forgot-password')}
//                 className='text-sm text-indigo-600 hover:text-indigo-800'
//               >
//                 Forgot Password?
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }
import { useEffect, useState, useRef } from 'react'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import axios from '../utils/axios'

export default function AuthPage() {
  const [otpMode, setOtpMode] = useState(false)
  const [otp, setOtp] = useState('')
  const [googleLoading, setGoogleLoading] = useState(false)
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [authChecked, setAuthChecked] = useState(false)

  const [searchParams] = useSearchParams()
  const clickTrackedRef = useRef(false) // Use ref to track if click was already tracked

  // Check if user is already authenticated
  useEffect(() => {
    const checkAuth = async () => {
      try {
        console.log('🔐 AuthPage: Checking if user is already authenticated...')
        const response = await axios.get('/api/auth/me')
        console.log('🔐 AuthPage: Auth response:', response.data)

        if (response.data.authenticated) {
          console.log(
            '✅ AuthPage: User already authenticated, redirecting to home'
          )
          navigate('/')
        }
      } catch (error) {
        console.error('💥 AuthPage: Auth check failed:', error)
      } finally {
        setAuthChecked(true)
      }
    }

    checkAuth()
  }, [navigate])

  // Handle URL errors (like Google auth failures)
  useEffect(() => {
    const error = searchParams.get('error')
    const email = searchParams.get('email')

    if (error) {
      switch (error) {
        case 'google_auth_failed':
          setError('Google authentication failed. Please try again.')
          break
        case 'manual_registration_exists':
          setError(
            `This email (${
              email || 'address'
            }) is already registered with email and password. Please sign in with your password instead.`
          )
          break
        case 'auth_failed':
          setError('Authentication failed. Please try again.')
          break
        default:
          setError('An error occurred during authentication.')
      }
    }
  }, [searchParams])

  // Fixed click tracking - runs only once even with Strict Mode
  useEffect(() => {
    // Skip if already tracked or no ref code
    const refCode = searchParams.get('ref')
    if (!refCode || clickTrackedRef.current) {
      return
    }

    // Mark as tracked immediately
    clickTrackedRef.current = true

    const trackAffiliateClick = async () => {
      try {
        console.log('🟡 Frontend: Tracking affiliate click for code:', refCode)
        // Store in localStorage for registration
        localStorage.setItem('affiliateRef', refCode)

        // Track the click in backend
        const response = await axios.post('/api/affiliates/track-click', {
          affiliateCode: refCode,
        })

        if (response.data.duplicate) {
          console.log('🔄 Frontend: Click already tracked recently')
        } else {
          console.log('✅ Frontend: New click tracked successfully')
        }
      } catch (error) {
        console.error('❌ Frontend: Failed to track affiliate click:', error)
      }
    }

    trackAffiliateClick()
  }, [searchParams])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (!isLogin && formData.password !== formData.confirmPassword) {
        setError('Passwords do not match')
        setLoading(false)
        return
      }

      const backendData = { ...formData }
      delete backendData.confirmPassword

      // Get affiliate code from localStorage if exists
      const affiliateCode = localStorage.getItem('affiliateRef')
      if (affiliateCode && !isLogin) {
        backendData.affiliateCode = affiliateCode
        console.log('🔗 Registration with affiliate code:', affiliateCode)
      }

      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register'
      console.log(
        '🚀 Making request to:',
        endpoint,
        'with affiliate code:',
        !!affiliateCode
      )

      const response = await axios.post(endpoint, backendData)
      console.log('✅ API response:', response.data)

      if (response.data.success) {
        if (isLogin) {
          console.log('🔐 Login successful, starting verification...')
          await verifyAuthentication()
        } else {
          // Clear affiliate code from storage after successful registration
          if (affiliateCode) {
            localStorage.removeItem('affiliateRef')
            console.log('🗑️ Cleared affiliate code from storage')
          }
          navigate('/verify-otp', { state: { email: formData.email } })
        }
      }
    } catch (err) {
      console.error('❌ Request failed:', err)
      setError(err.response?.data?.error || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    setGoogleLoading(true)
    setError('')

    // Get affiliate code from URL or localStorage
    const refCode =
      searchParams.get('ref') || localStorage.getItem('affiliateRef')

    // Build Google OAuth URL with referral code
    let googleAuthUrl = `${import.meta.env.VITE_API_URL}/api/auth/google`
    if (refCode) {
      googleAuthUrl += `?ref=${refCode}`
      console.log('🔗 Google OAuth with referral code:', refCode)
    }

    // This will redirect to Google OAuth with referral code
    window.location.href = googleAuthUrl
  }

  const verifyAuthentication = async () => {
    try {
      console.log('⏳ STEP 3a: Waiting for cookie to be set...')
      // Wait for cookie to be set
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log('🔍 STEP 3b: Checking authentication status...')
      // Check if we're actually authenticated
      const authResponse = await axios.get('/api/auth/me')
      console.log('📡 STEP 3c: Auth check response:', authResponse.data)

      if (authResponse.data.authenticated) {
        console.log('🎉 STEP 3d: Authentication verified, redirecting to home!')
        navigate('/dashboard')
      } else {
        console.log('❌ STEP 3e: Auth check failed - user not authenticated')
        setError('Login failed - please try again')
      }
    } catch (error) {
      console.error('💥 STEP 3f: Auth verification failed:', error)
      console.error('💥 Error response:', error.response?.data)
      setError('Failed to verify authentication')
    }
  }

  // Show loading while checking authentication status
  if (!authChecked) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center px-4 py-12'>
        <div className='w-full max-w-md bg-white rounded-xl shadow-2xl p-8 text-center'>
          <div className='flex flex-col items-center justify-center'>
            <svg
              className='animate-spin h-12 w-12 text-indigo-600 mb-4'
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
            <h3 className='text-lg font-medium text-gray-800'>
              Checking authentication...
            </h3>
            <p className='text-gray-600 mt-2'>
              Please wait while we verify your login status.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center px-4 py-12 relative'>
      {/* Back to Home outside the box */}
      <Link
        to='/'
        className='absolute top-6 right-6 text-white bg-indigo-700 hover:bg-indigo-800 font-semibold px-4 py-2 rounded shadow-lg transition'
      >
        &larr; Back to Home
      </Link>

      <div className='w-full max-w-md bg-white rounded-xl shadow-2xl p-8'>
        <h2 className='text-3xl font-bold text-center text-gray-800 mb-6'>
          {isLogin ? 'Sign In to Your Account' : 'Create Your Account'}
        </h2>

        {/* Error Message */}
        {error && (
          <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          {/* Name field - only for registration */}
          {!isLogin && (
            <div>
              <label
                htmlFor='name'
                className='block text-sm font-medium text-gray-700 mb-1'
              >
                Full Name
              </label>
              <input
                type='text'
                id='name'
                name='name'
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
                placeholder='Enter your full name'
              />
            </div>
          )}

          {/* Email field */}
          <div>
            <label
              htmlFor='email'
              className='block text-sm font-medium text-gray-700 mb-1'
            >
              Email Address
            </label>
            <input
              type='email'
              id='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              required
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
              placeholder='Enter your email'
            />
          </div>

          {/* Password field */}
          <div>
            <label
              htmlFor='password'
              className='block text-sm font-medium text-gray-700 mb-1'
            >
              Password
            </label>
            <input
              type='password'
              id='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              required
              minLength='6'
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
              placeholder='Enter your password'
            />
          </div>

          {/* Confirm Password field - only for registration */}
          {!isLogin && (
            <div>
              <label
                htmlFor='confirmPassword'
                className='block text-sm font-medium text-gray-700 mb-1'
              >
                Confirm Password
              </label>
              <input
                type='password'
                id='confirmPassword'
                name='confirmPassword'
                value={formData.confirmPassword}
                onChange={handleChange}
                required={!isLogin}
                minLength='6'
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                  formData.confirmPassword &&
                  formData.password !== formData.confirmPassword
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
                placeholder='Confirm your password'
              />
              {/* Password match indicator */}
              {formData.confirmPassword && (
                <p
                  className={`text-xs mt-1 ${
                    formData.password === formData.confirmPassword
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {formData.password === formData.confirmPassword
                    ? '✓ Passwords match'
                    : '✗ Passwords do not match'}
                </p>
              )}
            </div>
          )}

          {/* Submit button */}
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
                Processing...
              </span>
            ) : isLogin ? (
              'Sign In'
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className='mt-6 relative'>
          <div className='absolute inset-0 flex items-center'>
            <div className='w-full border-t border-gray-300'></div>
          </div>
          <div className='relative flex justify-center text-sm'>
            <span className='px-2 bg-white text-gray-500'>
              Or continue with
            </span>
          </div>
        </div>

        {/* Google OAuth Button */}
        <div className='mt-4'>
          <button
            onClick={handleGoogleLogin}
            disabled={googleLoading}
            className='w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition font-medium'
          >
            {googleLoading ? (
              <span className='flex items-center justify-center'>
                <svg
                  className='animate-spin -ml-1 mr-3 h-5 w-5 text-gray-700'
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
                Redirecting to Google...
              </span>
            ) : (
              <>
                <svg className='w-5 h-5 mr-3' viewBox='0 0 24 24'>
                  <path
                    fill='#4285F4'
                    d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
                  />
                  <path
                    fill='#34A853'
                    d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
                  />
                  <path
                    fill='#FBBC05'
                    d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
                  />
                  <path
                    fill='#EA4335'
                    d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
                  />
                </svg>
                Continue with Google
              </>
            )}
          </button>
        </div>

        {/* Toggle between login/signup */}
        <div className='mt-6 text-center'>
          <button
            type='button'
            onClick={() => {
              setIsLogin(!isLogin)
              setError('')
              // Reset confirm password when toggling
              setFormData((prev) => ({ ...prev, confirmPassword: '' }))
            }}
            className='text-indigo-600 hover:text-indigo-800 font-medium transition'
          >
            {isLogin
              ? "Don't have an account? Sign up"
              : 'Already have an account? Sign in'}
          </button>
          {isLogin && (
            <div className='text-right mt-2'>
              <button
                type='button'
                onClick={() => navigate('/forgot-password')}
                className='text-sm text-indigo-600 hover:text-indigo-800'
              >
                Forgot Password?
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
