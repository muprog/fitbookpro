// import React, { useEffect, useState } from 'react';
// import { supabase } from '../utils/supabaseClient';
// import { Link } from 'react-router-dom';

// const AffiliateDashboard = () => {
//   const [affiliate, setAffiliate] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [errorMsg, setErrorMsg] = useState('');

//   useEffect(() => {
//     const fetchAffiliate = async () => {
//       setLoading(true);
//       const {
//         data: { session },
//         error: sessionError,
//       } = await supabase.auth.getSession();

//       if (sessionError || !session?.user?.id) {
//         setErrorMsg('User not logged in.');
//         setLoading(false);
//         return;
//       }

//       const userId = session.user.id;

//       const { data, error } = await supabase
//         .from('affiliates')
//         .select('*')
//         .eq('id', userId)
//         .maybeSingle();

//       if (error) {
//         console.error('Error fetching affiliate:', error.message);
//         setErrorMsg('Failed to load affiliate data.');
//       } else {
//         setAffiliate(data);
//       }

//       setLoading(false);
//     };

//     fetchAffiliate();
//   }, []);

//   const trackingLink = affiliate
//     ? `https://fitbookpro.com/?ref=${affiliate.affiliate_code}`
//     : '';

//   if (loading) {
//     return <div className="text-center py-10 text-lg font-medium text-gray-700">Loading...</div>;
//   }

//   if (errorMsg) {
//     return <div className="text-center py-10 text-red-600 font-semibold">{errorMsg}</div>;
//   }

//   if (!affiliate) {
//     return <div className="text-center py-10 text-gray-500">Affiliate data not found.</div>;
//   }

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-10">
//       <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">Affiliate Dashboard</h1>

//       <div className="bg-white shadow rounded-lg p-6 space-y-4 border border-gray-100">
//         <div className="space-y-2">
//           <p><strong>Name:</strong> {affiliate.name}</p>
//           <p><strong>Email:</strong> {affiliate.email}</p>
//           <p><strong>Affiliate Code:</strong> <code>{affiliate.affiliate_code}</code></p>
//         </div>

//         <div className="mt-6">
//           <p className="font-semibold text-gray-700">Your Tracking Link:</p>
//           <div className="bg-gray-100 rounded px-4 py-2 mt-2 break-all text-blue-700 font-medium">
//             <a href={trackingLink} target="_blank" rel="noopener noreferrer">
//               {trackingLink}
//             </a>
//           </div>
//         </div>

//         <div className="mt-6 flex flex-col md:flex-row md:justify-between gap-4 pt-4 border-t border-gray-200">
//           <Link
//             to="/affiliate-analytics"
//             className="text-white bg-indigo-600 px-4 py-2 rounded text-center hover:bg-indigo-700 transition"
//           >
//             📈 View Click Analytics
//           </Link>
//           <Link
//             to="/affiliate-settings"
//             className="text-white bg-gray-700 px-4 py-2 rounded text-center hover:bg-gray-800 transition"
//           >
//             ⚙️ Update Account Info
//           </Link>
//           <Link
//             to="/"
//             className="text-indigo-600 bg-white border border-indigo-600 px-4 py-2 rounded text-center hover:bg-indigo-50 transition"
//           >
//             🏠 Back to Home
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AffiliateDashboard;

// import React, { useEffect, useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import api from '../utils/axios'

// const AffiliateDashboard = () => {
//   const [affiliate, setAffiliate] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [errorMsg, setErrorMsg] = useState('')
//   const [copySuccess, setCopySuccess] = useState('')
//   const navigate = useNavigate()

//   useEffect(() => {
//     const fetchAffiliate = async () => {
//       setLoading(true)
//       try {
//         const response = await api.get('/api/affiliates/me')
//         setAffiliate(response.data.affiliate)
//       } catch (error) {
//         console.error('Error fetching affiliate:', error)
//         if (error.response?.status === 401 || error.response?.status === 403) {
//           setErrorMsg('Please log in to access the affiliate dashboard.')
//           // Clear any cached data
//           setAffiliate(null)
//           // Redirect immediately
//           navigate('/affiliate-login')
//         } else if (error.response?.status === 404) {
//           setErrorMsg('Affiliate account not found.')
//         } else {
//           setErrorMsg('Failed to load affiliate data.')
//         }
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchAffiliate()
//   }, [navigate])

//   const trackingLink = affiliate
//     ? `${import.meta.env.VITE_CLIENT_URL}/Auth/?ref=${affiliate.affiliateCode}`
//     : ''

//   const handleCopyLink = async () => {
//     try {
//       await navigator.clipboard.writeText(trackingLink)
//       setCopySuccess('Copied to clipboard!')
//       setTimeout(() => setCopySuccess(''), 3000)
//     } catch (err) {
//       console.error('Failed to copy: ', err)
//       setCopySuccess('Failed to copy!')
//       setTimeout(() => setCopySuccess(''), 3000)
//     }
//   }

//   const handleLogout = async () => {
//     try {
//       await api.post('/api/affiliates/affiliate-logout')
//     } catch (error) {
//       console.error('Logout API error:', error)
//     } finally {
//       // Always clear local state and redirect, even if API call fails
//       setAffiliate(null)
//       setLoading(true)
//       // Force a hard redirect to clear any cached state
//       window.location.href = '/affiliate-login'
//     }
//   }

//   // If we have an error message that indicates not authenticated, show login prompt
//   if (
//     errorMsg &&
//     (errorMsg.includes('log in') || errorMsg.includes('Access denied'))
//   ) {
//     return (
//       <div className='max-w-4xl mx-auto px-4 py-10'>
//         <div className='bg-red-50 border border-red-200 rounded-lg p-6 text-center'>
//           <div className='text-red-600 font-semibold mb-4'>{errorMsg}</div>
//           <Link
//             to='/affiliate-login'
//             className='text-white bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700 transition'
//           >
//             🔑 Login to Affiliate Dashboard
//           </Link>
//         </div>
//       </div>
//     )
//   }

//   if (loading) {
//     return (
//       <div className='text-center py-10 text-lg font-medium text-gray-700'>
//         Loading...
//       </div>
//     )
//   }

//   if (!affiliate) {
//     return (
//       <div className='max-w-4xl mx-auto px-4 py-10'>
//         <div className='bg-red-50 border border-red-200 rounded-lg p-6 text-center'>
//           <div className='text-red-600 font-semibold mb-4'>
//             Please log in to access the affiliate dashboard.
//           </div>
//           <Link
//             to='/affiliate-login'
//             className='text-white bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700 transition'
//           >
//             🔑 Login to Affiliate Dashboard
//           </Link>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className='max-w-4xl mx-auto px-4 py-10'>
//       <div className='flex justify-between items-center mb-6'>
//         <h1 className='text-3xl font-bold text-indigo-700'>
//           Affiliate Dashboard
//         </h1>
//         <button
//           onClick={handleLogout}
//           className='bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition flex items-center gap-2'
//         >
//           <svg
//             className='w-4 h-4'
//             fill='none'
//             stroke='currentColor'
//             viewBox='0 0 24 24'
//           >
//             <path
//               strokeLinecap='round'
//               strokeLinejoin='round'
//               strokeWidth={2}
//               d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1'
//             />
//           </svg>
//           Logout
//         </button>
//       </div>

//       <div className='bg-white shadow rounded-lg p-6 space-y-4 border border-gray-100'>
//         <div className='space-y-2'>
//           <p>
//             <strong>Name:</strong> {affiliate.name}
//           </p>
//           <p>
//             <strong>Email:</strong> {affiliate.email}
//           </p>
//           <p>
//             <strong>Affiliate Code:</strong>{' '}
//             <code className='bg-gray-100 px-2 py-1 rounded'>
//               {affiliate.affiliateCode}
//             </code>
//           </p>
//           {affiliate.website && (
//             <p>
//               <strong>Website:</strong> {affiliate.website}
//             </p>
//           )}
//         </div>

//         <div className='mt-6'>
//           <p className='font-semibold text-gray-700'>Your Tracking Link:</p>
//           <div className='flex items-center gap-2 mt-2'>
//             <Link
//               to={`${trackingLink}`}
//               className='bg-gray-100 rounded px-4 py-2 break-all text-blue-500 hover:text-blue-700 font-medium flex-1'
//             >
//               {trackingLink}
//             </Link>
//             <button
//               onClick={handleCopyLink}
//               className='bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition flex items-center gap-2 whitespace-nowrap'
//             >
//               <svg
//                 className='w-4 h-4'
//                 fill='none'
//                 stroke='currentColor'
//                 viewBox='0 0 24 24'
//               >
//                 <path
//                   strokeLinecap='round'
//                   strokeLinejoin='round'
//                   strokeWidth={2}
//                   d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z'
//                 />
//               </svg>
//               Copy
//             </button>
//           </div>
//           {copySuccess && (
//             <p
//               className={`text-sm mt-2 ${
//                 copySuccess.includes('Failed')
//                   ? 'text-red-600'
//                   : 'text-green-600'
//               }`}
//             >
//               {copySuccess}
//             </p>
//           )}
//           <p className='text-sm text-gray-600 mt-2'>
//             Share this link to start earning commissions!
//           </p>
//         </div>

//         <div className='mt-6 flex flex-col md:flex-row md:justify-between gap-4 pt-4 border-t border-gray-200'>
//           <Link
//             to='/affiliate-analytics'
//             className='text-white bg-indigo-600 px-4 py-2 rounded text-center hover:bg-indigo-700 transition'
//           >
//             📈 View Click Analytics
//           </Link>
//           <Link
//             to='/affiliate-settings'
//             className='text-white bg-gray-700 px-4 py-2 rounded text-center hover:bg-gray-800 transition'
//           >
//             ⚙️ Update Account Info
//           </Link>
//           <Link
//             to='/'
//             className='text-indigo-600 bg-white border border-indigo-600 px-4 py-2 rounded text-center hover:bg-indigo-50 transition'
//           >
//             🏠 Back to Home
//           </Link>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AffiliateDashboard

import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../utils/axios'

const AffiliateDashboard = () => {
  const [affiliate, setAffiliate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [copySuccess, setCopySuccess] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const fetchAffiliate = async () => {
      setLoading(true)
      try {
        const response = await api.get('/api/affiliates/me')
        setAffiliate(response.data.affiliate)
      } catch (error) {
        console.error('Error fetching affiliate:', error)
        if (error.response?.status === 401 || error.response?.status === 403) {
          setErrorMsg('Please log in to access the affiliate dashboard.')
          setAffiliate(null)
          navigate('/affiliate-login')
        } else if (error.response?.status === 404) {
          setErrorMsg('Affiliate account not found.')
        } else {
          setErrorMsg('Failed to load affiliate data.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchAffiliate()
  }, [navigate])

  const trackingLink = affiliate
    ? `${import.meta.env.VITE_CLIENT_URL}/Auth/?ref=${affiliate.affiliateCode}`
    : ''

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(trackingLink)
      setCopySuccess('Copied to clipboard!')
      setTimeout(() => setCopySuccess(''), 3000)
    } catch (err) {
      console.error('Failed to copy: ', err)
      setCopySuccess('Failed to copy!')
      setTimeout(() => setCopySuccess(''), 3000)
    }
  }

  const handleLogout = async () => {
    try {
      await api.post('/api/affiliates/affiliate-logout')
    } catch (error) {
      console.error('Logout API error:', error)
    } finally {
      setAffiliate(null)
      setLoading(true)
      window.location.href = '/affiliate-login'
    }
  }

  if (
    errorMsg &&
    (errorMsg.includes('log in') || errorMsg.includes('Access denied'))
  ) {
    return (
      <div className='max-w-4xl mx-auto px-4 py-10'>
        <div className='bg-red-50 border border-red-200 rounded-lg p-6 text-center'>
          <div className='text-red-600 font-semibold mb-4'>{errorMsg}</div>
          <Link
            to='/affiliate-login'
            className='text-white bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700 transition'
          >
            🔑 Login to Affiliate Dashboard
          </Link>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className='text-center py-10 text-lg font-medium text-gray-700'>
        Loading...
      </div>
    )
  }

  if (!affiliate) {
    return (
      <div className='max-w-4xl mx-auto px-4 py-10'>
        <div className='bg-red-50 border border-red-200 rounded-lg p-6 text-center'>
          <div className='text-red-600 font-semibold mb-4'>
            Please log in to access the affiliate dashboard.
          </div>
          <Link
            to='/affiliate-login'
            className='text-white bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700 transition'
          >
            🔑 Login to Affiliate Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className='max-w-4xl mx-auto px-4 py-10'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-3xl font-bold text-indigo-700'>
          Affiliate Dashboard
        </h1>
        <button
          onClick={handleLogout}
          className='bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition flex items-center gap-2'
        >
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1'
            />
          </svg>
          Logout
        </button>
      </div>

      <div className='bg-white shadow rounded-lg p-6 space-y-4 border border-gray-100'>
        <div className='space-y-2'>
          <p>
            <strong>Name:</strong> {affiliate.name}
          </p>
          <p>
            <strong>Email:</strong> {affiliate.email}
          </p>
          <p>
            <strong>Affiliate Code:</strong>{' '}
            <code className='bg-gray-100 px-2 py-1 rounded'>
              {affiliate.affiliateCode}
            </code>
          </p>
          {affiliate.website && (
            <p>
              <strong>Website:</strong> {affiliate.website}
            </p>
          )}
        </div>

        <div className='mt-6'>
          <p className='font-semibold text-gray-700'>Your Tracking Link:</p>
          <div className='flex items-center gap-2 mt-2'>
            <div className='bg-gray-100 rounded px-4 py-2 break-all text-blue-500 font-medium flex-1'>
              {trackingLink}
            </div>
            <button
              onClick={handleCopyLink}
              className='bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition flex items-center gap-2 whitespace-nowrap'
            >
              <svg
                className='w-4 h-4'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z'
                />
              </svg>
              Copy
            </button>
          </div>

          {/* Test Link Button */}

          {copySuccess && (
            <p
              className={`text-sm mt-2 ${
                copySuccess.includes('Failed')
                  ? 'text-red-600'
                  : 'text-green-600'
              }`}
            >
              {copySuccess}
            </p>
          )}
          <p className='text-sm text-gray-600 mt-2'>
            Share this link to start earning commissions!
          </p>
        </div>

        <div className='mt-6 flex flex-col md:flex-row md:justify-between gap-4 pt-4 border-t border-gray-200'>
          <Link
            to='/affiliate-analytics'
            className='text-white bg-indigo-600 px-4 py-2 rounded text-center hover:bg-indigo-700 transition'
          >
            📈 View Click Analytics
          </Link>
          <Link
            to='/affiliate-settings'
            className='text-white bg-gray-700 px-4 py-2 rounded text-center hover:bg-gray-800 transition'
          >
            ⚙️ Update Account Info
          </Link>
          <Link
            to='/'
            className='text-indigo-600 bg-white border border-indigo-600 px-4 py-2 rounded text-center hover:bg-indigo-50 transition'
          >
            🏠 Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AffiliateDashboard
