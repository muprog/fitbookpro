// import { Link, useNavigate } from 'react-router-dom'
// import { useState, useEffect } from 'react'
// import { HiMenu, HiX } from 'react-icons/hi'
// import { supabase } from '../utils/supabaseClient'

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false)
//   const [userEmail, setUserEmail] = useState(null)
//   const navigate = useNavigate()

//   useEffect(() => {
//     const getUser = async () => {
//       const { data } = await supabase.auth.getUser()
//       setUserEmail(data?.user?.email || null)
//     }

//     getUser()

//     const { data: listener } = supabase.auth.onAuthStateChange(() => {
//       getUser()
//     })

//     return () => {
//       listener?.subscription.unsubscribe()
//     }
//   }, [])

//   const handleLogout = async () => {
//     await supabase.auth.signOut()
//     setUserEmail(null)
//   }

//   const handleEmailClick = () => {
//     navigate('/dashboard')
//     setIsOpen(false) // also close mobile menu if open
//   }

//   return (
//     <nav className='bg-white shadow sticky top-0 z-50'>
//       <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
//         <Link to='/' className='text-2xl font-extrabold text-blue-600'>
//           FitBookPro
//         </Link>

//         {/* Desktop Menu */}
//         <div className='hidden md:flex space-x-6 text-gray-700 font-medium items-center'>
//           <Link to='/affiliate' className='hover:text-blue-500 transition'>
//             Be an Affiliate
//           </Link>
//           <Link to='/pricing' className='hover:text-blue-500 transition'>
//             Pricing
//           </Link>
//           {userEmail ? (
//             <>
//               <button
//                 onClick={handleEmailClick}
//                 className='text-blue-600 hover:underline'
//               >
//                 {userEmail}
//               </button>
//               <button
//                 onClick={handleLogout}
//                 className='ml-2 px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600 transition'
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <Link to='/auth' className='hover:text-blue-500 transition'>
//               Login
//             </Link>
//           )}
//         </div>

//         {/* Hamburger Button */}
//         <div className='md:hidden'>
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className='text-3xl text-blue-600 focus:outline-none'
//           >
//             {isOpen ? <HiX /> : <HiMenu />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className='md:hidden px-6 pb-4 space-y-3 text-gray-700 font-medium'>
//           <Link
//             to='/affiliate'
//             className='block hover:text-blue-500'
//             onClick={() => setIsOpen(false)}
//           >
//             Be an Affiliate
//           </Link>
//           <Link
//             to='/dashboard'
//             className='block hover:text-blue-500'
//             onClick={() => setIsOpen(false)}
//           >
//             Dashboard
//           </Link>
//           {userEmail ? (
//             <>
//               <button
//                 onClick={handleEmailClick}
//                 className='block text-blue-600 hover:underline'
//               >
//                 {userEmail}
//               </button>
//               <button
//                 onClick={() => {
//                   handleLogout()
//                   setIsOpen(false)
//                 }}
//                 className='w-full text-left px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition'
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <Link
//               to='/auth'
//               className='block hover:text-blue-500'
//               onClick={() => setIsOpen(false)}
//             >
//               Login
//             </Link>
//           )}
//         </div>
//       )}
//     </nav>
//   )
// }

// import { Link, useNavigate } from 'react-router-dom'
// import { useState, useEffect } from 'react'
// import { HiMenu, HiX } from 'react-icons/hi'
// import api from '../utils/axios'

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false)
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const navigate = useNavigate()

//   useEffect(() => {
//     checkAuthStatus()
//   }, [])

//   const checkAuthStatus = async () => {
//     try {
//       setLoading(true)
//       const response = await api.get('/api/auth/me')

//       if (response.data.authenticated && response.data.user) {
//         setUser(response.data.user)
//       } else {
//         setUser(null)
//       }
//     } catch (error) {
//       console.error('Error checking auth status:', error)
//       setUser(null)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleLogout = async () => {
//     try {
//       await api.post('/api/auth/logout')
//     } catch (error) {
//       console.error('Logout error:', error)
//     } finally {
//       // Always clear user state regardless of API response
//       setUser(null)
//       navigate('/')
//       setIsOpen(false)
//     }
//   }

//   const handleDashboardClick = () => {
//     navigate('/dashboard')
//     setIsOpen(false)
//   }

//   const handleAuthClick = () => {
//     navigate('/auth')
//     setIsOpen(false)
//   }

//   // Show loading state briefly
//   if (loading) {
//     return (
//       <nav className='bg-white shadow sticky top-0 z-50'>
//         <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
//           <Link to='/' className='text-2xl font-extrabold text-blue-600'>
//             FitBookPro
//           </Link>
//           <div className='text-gray-500'>Loading...</div>
//         </div>
//       </nav>
//     )
//   }

//   return (
//     <nav className='bg-white shadow sticky top-0 z-50'>
//       <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
//         <Link to='/' className='text-2xl font-extrabold text-blue-600'>
//           FitBookPro
//         </Link>

//         {/* Desktop Menu */}
//         <div className='hidden md:flex space-x-6 text-gray-700 font-medium items-center'>
//           <Link to='/affiliate' className='hover:text-blue-500 transition'>
//             Be an Affiliate
//           </Link>
//           <Link to='/pricing' className='hover:text-blue-500 transition'>
//             Pricing
//           </Link>
//           {user ? (
//             <>
//               <button
//                 onClick={handleDashboardClick}
//                 className='text-blue-600 hover:underline'
//                 title='Go to Dashboard'
//               >
//                 {user.email || user.name || 'Dashboard'}
//               </button>
//               <button
//                 onClick={handleLogout}
//                 className='ml-2 px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600 transition'
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <button
//               onClick={handleAuthClick}
//               className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition'
//             >
//               Login
//             </button>
//           )}
//         </div>

//         {/* Hamburger Button */}
//         <div className='md:hidden'>
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className='text-3xl text-blue-600 focus:outline-none'
//           >
//             {isOpen ? <HiX /> : <HiMenu />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className='md:hidden px-6 pb-4 space-y-3 text-gray-700 font-medium'>
//           <Link
//             to='/affiliate'
//             className='block hover:text-blue-500 py-2'
//             onClick={() => setIsOpen(false)}
//           >
//             Be an Affiliate
//           </Link>
//           <Link
//             to='/pricing'
//             className='block hover:text-blue-500 py-2'
//             onClick={() => setIsOpen(false)}
//           >
//             Pricing
//           </Link>
//           {user ? (
//             <>
//               <button
//                 onClick={handleDashboardClick}
//                 className='block text-blue-600 hover:underline py-2 text-left w-full'
//               >
//                 {user.email || user.name || 'Dashboard'}
//               </button>
//               <button
//                 onClick={handleLogout}
//                 className='w-full text-left px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition'
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <button
//               onClick={handleAuthClick}
//               className='w-full text-left px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition'
//             >
//               Login
//             </button>
//           )}
//         </div>
//       )}
//     </nav>
//   )
// }

import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import api from '../utils/axios' // Adjust the import path as needed

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      setLoading(true)
      const response = await api.get('/api/auth/me')

      if (response.data.authenticated && response.data.user) {
        setUser(response.data.user)
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error('Error checking auth status:', error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await api.post('/api/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setUser(null)
      navigate('/')
      setIsOpen(false)
    }
  }

  const handleDashboardClick = () => {
    navigate('/dashboard')
    setIsOpen(false)
  }

  const handleAuthClick = () => {
    navigate('/auth')
    setIsOpen(false)
  }

  const handlePricingClick = () => {
    if (location.pathname === '/') {
      // If we're already on home page, scroll to pricing section
      const pricingSection = document.getElementById('pricing')
      if (pricingSection) {
        pricingSection.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      // If we're on another page, navigate to home and then scroll
      navigate('/')
      // Use setTimeout to wait for navigation to complete
      setTimeout(() => {
        const pricingSection = document.getElementById('pricing')
        if (pricingSection) {
          pricingSection.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
    setIsOpen(false)
  }

  // Show loading state briefly
  if (loading) {
    return (
      <nav className='bg-white shadow sticky top-0 z-50'>
        <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
          <Link to='/' className='text-2xl font-extrabold text-blue-600'>
            FitBookPro
          </Link>
          <div className='text-gray-500'>Loading...</div>
        </div>
      </nav>
    )
  }

  return (
    <nav className='bg-white shadow sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
        <Link to='/' className='text-2xl font-extrabold text-blue-600'>
          FitBookPro
        </Link>

        {/* Desktop Menu */}
        <div className='hidden md:flex space-x-6 text-gray-700 font-medium items-center'>
          <Link to='/affiliate' className='hover:text-blue-500 transition'>
            Be an Affiliate
          </Link>

          {/* Pricing button that scrolls to section */}
          <button
            onClick={handlePricingClick}
            className='hover:text-blue-500 transition'
          >
            Pricing
          </button>

          {user ? (
            <>
              <button
                onClick={handleDashboardClick}
                className='text-blue-600 hover:underline'
                title='Go to Dashboard'
              >
                {user.email || user.name || 'Dashboard'}
              </button>
              <button
                onClick={handleLogout}
                className='ml-2 px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600 transition'
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={handleAuthClick}
              className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition'
            >
              Login
            </button>
          )}
        </div>

        {/* Hamburger Button */}
        <div className='md:hidden'>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='text-3xl text-blue-600 focus:outline-none'
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden px-6 pb-4 space-y-3 text-gray-700 font-medium'>
          <Link
            to='/affiliate'
            className='block hover:text-blue-500 py-2'
            onClick={() => setIsOpen(false)}
          >
            Be an Affiliate
          </Link>

          {/* Pricing button in mobile menu */}
          <button
            onClick={handlePricingClick}
            className='block hover:text-blue-500 py-2 text-left w-full'
          >
            Pricing
          </button>

          {user ? (
            <>
              <button
                onClick={handleDashboardClick}
                className='block text-blue-600 hover:underline py-2 text-left w-full'
              >
                {user.email || user.name || 'Dashboard'}
              </button>
              <button
                onClick={handleLogout}
                className='w-full text-left px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition'
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={handleAuthClick}
              className='w-full text-left px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition'
            >
              Login
            </button>
          )}
        </div>
      )}
    </nav>
  )
}
