// import React, { useState, useEffect, useRef } from 'react';
// import { supabase } from '../utils/supabaseClient';
// import { useNavigate, Link } from 'react-router-dom';

// const AffiliateSignup = () => {
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     password: '',
//     website: '',
//   });
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState('');
//   const canvasRef = useRef(null);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const generateAffiliateCode = (email) =>
//     email.split('@')[0] + Math.floor(Math.random() * 10000);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setErrorMsg('');

//     const { data, error } = await supabase.auth.signUp({
//       email: form.email,
//       password: form.password,
//     });

//     if (error) {
//       setErrorMsg(error.message);
//       setLoading(false);
//       return;
//     }

//     const user = data.user;
//     if (!user) {
//       setErrorMsg('Signup failed. Try again.');
//       setLoading(false);
//       return;
//     }

//     const { error: insertError } = await supabase.from('affiliates').insert([
//       {
//         id: user.id,
//         name: form.name,
//         email: form.email,
//         website: form.website || null,
//         affiliate_code: generateAffiliateCode(form.email),
//       },
//     ]);

//     if (insertError) {
//       setErrorMsg(insertError.message);
//       setLoading(false);
//       return;
//     }

//     setLoading(false);
//     navigate('/affiliate-dashboard');
//   };

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext('2d');
//     let width = window.innerWidth;
//     let height = window.innerHeight;
//     canvas.width = width;
//     canvas.height = height;

//     const particles = Array.from({ length: 60 }, () => ({
//       x: Math.random() * width,
//       y: Math.random() * height,
//       r: Math.random() * 2 + 1,
//       dx: (Math.random() - 0.5) * 0.5,
//       dy: (Math.random() - 0.5) * 0.5,
//       color: `hsl(${Math.random() * 360}, 70%, 60%)`,
//     }));

//     function animate() {
//       ctx.clearRect(0, 0, width, height);
//       particles.forEach((p) => {
//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
//         ctx.fillStyle = p.color;
//         ctx.fill();
//         p.x += p.dx;
//         p.y += p.dy;
//         if (p.x < 0 || p.x > width) p.dx *= -1;
//         if (p.y < 0 || p.y > height) p.dy *= -1;
//       });
//       requestAnimationFrame(animate);
//     }

//     animate();

//     const handleResize = () => {
//       width = window.innerWidth;
//       height = window.innerHeight;
//       canvas.width = width;
//       canvas.height = height;
//     };

//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <>
//       <style>{`
//         .gradient-bg {
//           background: linear-gradient(270deg, #0f172a, #1e3a8a, #2563eb, #7c3aed, #0f172a);
//           background-size: 1000% 1000%;
//           animation: gradientShift 15s ease infinite;
//         }
//         @keyframes gradientShift {
//           0% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//           100% { background-position: 0% 50%; }
//         }
//         .fade-in {
//           animation: fadeIn 0.8s ease-out both;
//         }
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         canvas {
//           position: fixed;
//           top: 0;
//           left: 0;
//           z-index: 0;
//           pointer-events: none;
//         }
//         .back-home-link {
//           position: fixed;
//           top: 1rem;
//           right: 1rem;
//           background: rgba(255 255 255 / 0.2);
//           color: #d0d7ff;
//           padding: 0.6rem 1.2rem;
//           border-radius: 9999px;
//           font-size: 0.875rem;
//           font-weight: 700;
//           text-decoration: none;
//           transition: background-color 0.3s ease, color 0.3s ease;
//           display: flex;
//           align-items: center;
//           gap: 0.4rem;
//           z-index: 20;
//         }
//         .back-home-link:hover {
//           background: rgba(255 255 255 / 0.4);
//           color: white;
//         }
//         .back-home-link svg {
//           width: 16px;
//           height: 16px;
//           stroke-width: 2;
//           stroke: currentColor;
//           flex-shrink: 0;
//         }
//       `}</style>

//       <canvas ref={canvasRef} />

//       <div className="min-h-screen flex items-center justify-center px-4 gradient-bg relative z-10">
//         <Link to="/" className="back-home-link" aria-label="Go back to Home">
//           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//           </svg>
//           Back to Home
//         </Link>

//         <div className="bg-white max-w-md w-full p-8 rounded-xl shadow-2xl fade-in">
//           <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
//             Affiliate Signup
//           </h2>

//           {errorMsg && <p className="text-red-600 text-sm mb-4 text-center">{errorMsg}</p>}

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               required
//               onChange={handleChange}
//               className="w-full border rounded px-4 py-2 focus:outline-none focus:ring focus:border-indigo-400"
//             />
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               required
//               onChange={handleChange}
//               className="w-full border rounded px-4 py-2 focus:outline-none focus:ring focus:border-indigo-400"
//             />
//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               required
//               onChange={handleChange}
//               className="w-full border rounded px-4 py-2 focus:outline-none focus:ring focus:border-indigo-400"
//             />
//             <input
//               type="text"
//               name="website"
//               placeholder="Website (optional)"
//               onChange={handleChange}
//               className="w-full border rounded px-4 py-2 focus:outline-none focus:ring focus:border-indigo-400"
//             />
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
//             >
//               {loading ? 'Signing up...' : 'Sign Up'}
//             </button>
//           </form>

//           <p className="text-center mt-4 text-sm text-gray-600">
//             Already have an account?{' '}
//             <Link to="/affiliate-login" className="text-indigo-600 underline">
//               Log in here
//             </Link>
//           </p>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AffiliateSignup;

import React, { useState, useEffect, useRef } from 'react'
import axios from '../utils/axios'
import { useNavigate, Link } from 'react-router-dom'

const AffiliateSignup = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '', // Added confirm password
    website: '',
  })
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const canvasRef = useRef(null)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    // Clear error when user types
    if (errorMsg) setErrorMsg('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    // Frontend validation for confirm password
    if (form.password !== form.confirmPassword) {
      setErrorMsg('Passwords do not match')
      setLoading(false)
      return
    }

    // Password strength validation
    if (form.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long')
      setLoading(false)
      return
    }

    try {
      // Prepare data for backend (exclude confirmPassword)
      const backendData = {
        name: form.name,
        email: form.email,
        password: form.password,
        website: form.website || '',
        userType: 'affiliate',
      }

      console.log('Sending affiliate registration:', backendData)

      const response = await axios.post(
        '/api/auth/affiliate-register',
        backendData
      )

      if (response.data.success) {
        // Redirect to OTP verification page with email
        navigate('/affiliate-otp-verification', {
          state: {
            email: form.email,
            message:
              'Registration successful! Please check your email for OTP verification.',
          },
        })
      }
    } catch (err) {
      console.error('Registration error:', err)
      setErrorMsg(
        err.response?.data?.error || 'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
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
          <h2 className='text-3xl font-bold mb-6 text-center text-indigo-700'>
            Affiliate Signup
          </h2>

          {errorMsg && (
            <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm text-center'>
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <input
                type='text'
                name='name'
                placeholder='Full Name'
                required
                value={form.name}
                onChange={handleChange}
                className='w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
              />
            </div>

            <div>
              <input
                type='email'
                name='email'
                placeholder='Email'
                required
                value={form.email}
                onChange={handleChange}
                className='w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
              />
            </div>

            <div>
              <input
                type='password'
                name='password'
                placeholder='Password'
                required
                value={form.password}
                onChange={handleChange}
                minLength='6'
                className='w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
              />
            </div>

            <div>
              <input
                type='password'
                name='confirmPassword'
                placeholder='Confirm Password'
                required
                value={form.confirmPassword}
                onChange={handleChange}
                minLength='6'
                className={`w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                  showPasswordMatch && !passwordsMatch
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
              />
              {/* Password match indicator */}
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

            <div>
              <input
                type='text'
                name='website'
                placeholder='Website (optional)'
                value={form.website}
                onChange={handleChange}
                className='w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
              />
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
                  Signing Up...
                </span>
              ) : (
                'Sign Up as Affiliate'
              )}
            </button>
          </form>

          <p className='text-center mt-4 text-sm text-gray-600'>
            Already have an account?{' '}
            <Link
              to='/affiliate-login'
              className='text-indigo-600 hover:text-indigo-800 font-medium transition'
            >
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </>
  )
}

export default AffiliateSignup
