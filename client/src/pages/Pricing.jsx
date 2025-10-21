// import React, { useState } from 'react';
// import PlanCard from '../components/PlanCard';
// import Modal from '../components/Modal';
// import { Link } from 'react-router-dom';
// import { createClient } from '@supabase/supabase-js';

// const supabase = createClient(
//   import.meta.env.VITE_SUPABASE_URL,
//   import.meta.env.VITE_SUPABASE_ANON_KEY
// );

// export default function Pricing({ isEmbedded = false }) {
//   const [isYearly, setIsYearly] = useState(false);
//   const [loadingStripeId, setLoadingStripeId] = useState(null);
//   const [loadingPaypalId, setLoadingPaypalId] = useState(null);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalMessage, setModalMessage] = useState('');

//   const plans = [
//     {
//       title: 'Pro',
//       monthly: 9.99,
//       yearly: 99.99,
//       features: [
//         'Generate 200-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//       highlight: true,
//       priceId: isYearly
//         ? 'price_1RTMdnDA9issUI115tvF71mC'
//         : 'price_1RTMWzDA9issUI11Ta8doDjx',
//     },
//     {
//       title: 'Premium',
//       monthly: 29.99,
//       yearly: 299.99,
//       features: [
//         'Generate 500-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//       priceId: isYearly
//         ? 'price_1RTMgHDA9issUI11FQWCxfuI'
//         : 'price_1RTMZUDA9issUI11EZMqSLE9',
//     },
//     {
//       title: 'Elite',
//       monthly: 59.99,
//       yearly: 599.99,
//       features: [
//         'Generate 1000-page eBook',
//         'Ultra HD Book Cover',
//         'Advanced WYSIWYG Editor',
//         'PDF & EPUB Export',
//         'Priority Support',
//       ],
//       priceId: isYearly
//         ? 'price_1RTMikDA9issUI11uFUHno8g'
//         : 'price_1RTMa1DA9issUI110u4sa7Y6',
//     },
//   ];

//   const showModal = (message) => {
//     setModalMessage(message);
//     setModalOpen(true);
//   };

//   const handleStripeSubscribe = async (priceId) => {
//     setLoadingStripeId(priceId);
//     const { data: userData } = await supabase.auth.getUser();
//     const userId = userData.user?.id;

//     if (!userId) {
//       setLoadingStripeId(null);
//       showModal('You must be signed in to subscribe.');
//       return;
//     }

//     const { data, error } = await supabase.functions.invoke('stripe-checkout', {
//       body: { priceId, userId },
//       headers: {
//         Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
//       },
//     });

//     setLoadingStripeId(null);

//     if (error) {
//       console.error('Stripe error:', error);
//       showModal('Stripe checkout failed. Please try again.');
//       return;
//     }

//     if (data?.url) {
//       window.location.href = data.url;
//     }
//   };

//   const handlePaypalSubscribe = async (plan) => {
//     setLoadingPaypalId(plan.title);
//     const { data: userData } = await supabase.auth.getUser();
//     const userId = userData.user?.id;

//     if (!userId) {
//       setLoadingPaypalId(null);
//       showModal('You must be signed in to subscribe.');
//       return;
//     }

//     const amount = (isYearly ? plan.yearly : plan.monthly).toFixed(2);

//     const { data, error } = await supabase.functions.invoke('create-paypal-order', {
//       body: {
//         amount,
//         planTitle: plan.title,
//         billingCycle: isYearly ? 'YEAR' : 'MONTH',
//         userId,
//       },
//       headers: {
//         Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
//       },
//     });

//     setLoadingPaypalId(null);

//     if (error || !data?.approvalUrl) {
//       console.error('PayPal error:', error, data);
//       showModal('PayPal subscription failed. Please try again.');
//       return;
//     }

//     window.location.href = data.approvalUrl;
//   };

//   const formatPrice = (amount) => `$${amount.toFixed(2)}`;

//   return (
//     <>
//       <div className="w-full bg-gray-50 py-16 px-4">
//         <div className="max-w-7xl mx-auto">
//           {/* Header section */}
//           <div className="relative mb-6">
//             <h1 className="text-4xl font-bold text-gray-800 text-center">
//               Choose Your Plan
//             </h1>
//             {!isEmbedded && (
//               <div className="absolute right-0 top-0">
//                 <Link
//                   to="/"
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition whitespace-nowrap"
//                 >
//                   &larr; Back to Home
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Toggle switch */}
//           <div className="flex justify-center items-center mb-12 mt-6 flex-wrap">
//             <span className="text-sm text-gray-600 mr-2">Monthly</span>
//             <label className="relative inline-flex items-center cursor-pointer">
//               <input
//                 type="checkbox"
//                 className="sr-only peer"
//                 checked={isYearly}
//                 onChange={() => setIsYearly(!isYearly)}
//               />
//               <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition" />
//               <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transform peer-checked:translate-x-full transition" />
//             </label>
//             <span className="text-sm text-gray-600 ml-2">
//               Yearly <span className="text-green-500">(Save 30%)</span>
//             </span>
//           </div>

//           {/* Pricing Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {plans.map((plan, index) => (
//               <PlanCard
//                 key={index}
//                 title={plan.title}
//                 price={formatPrice(isYearly ? plan.yearly : plan.monthly)}
//                 features={plan.features}
//                 highlight={plan.highlight}
//                 onStripeSubscribe={() => handleStripeSubscribe(plan.priceId)}
//                 onPaypalSubscribe={() => handlePaypalSubscribe(plan)}
//                 loadingStripe={loadingStripeId === plan.priceId}
//                 loadingPaypal={loadingPaypalId === plan.title}
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Modal */}
//       <Modal
//         isOpen={modalOpen}
//         onClose={() => setModalOpen(false)}
//         title="Notice"
//       >
//         <p>{modalMessage}</p>
//       </Modal>
//     </>
//   );
// }

// import React, { useState, useEffect } from 'react'
// import PlanCard from '../components/PlanCard'
// import Modal from '../components/Modal'
// import { Link } from 'react-router-dom'
// import axios from '../utils/axios'
// import DashboardNavbar from '../components/DashboardNavbar'
// import { useNavigate } from 'react-router-dom'

// export default function Pricing({ isEmbedded = false }) {
//   const [isYearly, setIsYearly] = useState(false)
//   const [modalOpen, setModalOpen] = useState(false)
//   const [modalMessage, setModalMessage] = useState('')
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const navigate = useNavigate()

//   const plans = [
//     {
//       title: 'Pro',
//       monthly: 9.99,
//       yearly: 99.99,
//       pages: 200,
//       features: [
//         'Generate 200-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//       highlight: true,
//     },
//     {
//       title: 'Premium',
//       monthly: 29.99,
//       yearly: 299.99,
//       pages: 500,
//       features: [
//         'Generate 500-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//     },
//     {
//       title: 'Elite',
//       monthly: 59.99,
//       yearly: 599.99,
//       pages: 1000,
//       features: [
//         'Generate 1000-page eBook',
//         'Ultra HD Book Cover',
//         'Advanced WYSIWYG Editor',
//         'PDF & EPUB Export',
//         'Priority Support',
//       ],
//     },
//   ]

//   // Load user data and PayPal SDK
//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const response = await axios.get('/api/auth/me')
//         if (response.data.authenticated && response.data.user) {
//           setUser(response.data.user)
//         } else if (!isEmbedded) {
//           // Only redirect if NOT embedded in home page
//           console.log('User not authenticated, redirecting to login...')
//           navigate('/auth')
//         }
//         // If embedded in home page, just continue without user
//       } catch (error) {
//         console.error('Auth check failed:', error)
//         if (!isEmbedded) {
//           // Only redirect if NOT embedded in home page
//           navigate('/auth')
//         }
//       } finally {
//         setLoading(false)
//       }
//     }

//     checkAuth()

//     // Load PayPal SDK
//     if (!window.paypal) {
//       const script = document.createElement('script')
//       script.src = `https://www.paypal.com/sdk/js?client-id=${
//         import.meta.env.VITE_PAYPAL_CLIENT_ID
//       }&currency=USD`
//       document.head.appendChild(script)
//     }
//   }, [navigate, isEmbedded]) // Add isEmbedded to dependencies

//   // Show loading while checking authentication (only for standalone page)
//   if (loading && !isEmbedded) {
//     return (
//       <div className='min-h-screen flex items-center justify-center bg-gray-50'>
//         <div className='text-center'>
//           <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto'></div>
//           <p className='mt-4 text-gray-600'>Checking authentication...</p>
//         </div>
//       </div>
//     )
//   }

//   // Handle logout for navbar
//   const handleLogout = async () => {
//     try {
//       await axios.post('/api/auth/logout')
//       navigate('/auth')
//     } catch (error) {
//       console.error('Logout error:', error)
//       navigate('/auth')
//     }
//   }

//   const showModal = (message) => {
//     setModalMessage(message)
//     setModalOpen(true)
//   }

//   const checkAuth = async () => {
//     try {
//       const response = await axios.get('/api/auth/me')
//       return response.data.authenticated ? response.data.user : null
//     } catch (error) {
//       console.error('Auth check failed:', error)
//       return null
//     }
//   }

//   const handlePaymentSuccess = async (orderData, plan, userId) => {
//     try {
//       const response = await axios.post('/api/payments/success', {
//         orderId: orderData.id,
//         planTitle: plan.title,
//         pages: plan.pages,
//         userId: userId,
//         amount: orderData.purchase_units[0].amount.value,
//         billingCycle: isYearly ? 'yearly' : 'monthly',
//         paymentData: orderData,
//       })

//       if (response.data.success) {
//         showModal(
//           `🎉 Success! You've upgraded to ${plan.title} plan with ${plan.pages} pages. Redirecting...`
//         )
//         setTimeout(() => navigate('/dashboard'), 3000)
//       } else {
//         throw new Error(response.data.error)
//       }
//     } catch (error) {
//       console.error('Failed to update user:', error)
//       showModal(
//         'Payment successful! Please refresh the page to see your updated plan.'
//       )
//     }
//   }

//   const handleGetStarted = (plan) => {
//     if (user) {
//       // User is logged in - proceed with payment
//       // This will be handled by the PlanCard component
//     } else {
//       // User is not logged in - redirect to auth
//       navigate('/auth')
//     }
//   }

//   const formatPrice = (amount) => `$${amount.toFixed(2)}`

//   return (
//     <>
//       {/* Show DashboardNavbar only for standalone page, not when embedded */}
//       {!isEmbedded && <DashboardNavbar user={user} onLogout={handleLogout} />}

//       <div className='w-full bg-gray-50 py-16 px-4'>
//         <div className='max-w-7xl mx-auto'>
//           {/* Header section - Different headers for embedded vs standalone */}
//           <div className='relative mb-6'>
//             <h1 className='text-4xl font-bold text-gray-800 text-center'>
//               Choose Your Plan
//             </h1>
//             {!isEmbedded ? (
//               // Standalone page - show "Back to Dashboard"
//               <div className='absolute right-0 top-0'>
//                 <Link
//                   to='/dashboard'
//                   className='bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition whitespace-nowrap'
//                 >
//                   &larr; Back to Dashboard
//                 </Link>
//               </div>
//             ) : (
//               // Embedded in home page - show "Get Started" message
//               <div className='text-center mt-4'>
//                 <p className='text-lg text-gray-600'>
//                   Ready to create amazing eBooks? Choose your plan and get
//                   started!
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Toggle switch */}
//           <div className='flex justify-center items-center mb-12 mt-6 flex-wrap'>
//             <span className='text-sm text-gray-600 mr-2'>Monthly</span>
//             <label className='relative inline-flex items-center cursor-pointer'>
//               <input
//                 type='checkbox'
//                 className='sr-only peer'
//                 checked={isYearly}
//                 onChange={() => setIsYearly(!isYearly)}
//               />
//               <div className='w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition' />
//               <div className='absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transform peer-checked:translate-x-full transition' />
//             </label>
//             <span className='text-sm text-gray-600 ml-2'>
//               Yearly <span className='text-green-500'>(Save 30%)</span>
//             </span>
//           </div>

//           {/* Pricing Cards */}
//           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
//             {plans.map((plan, index) => (
//               <PlanCard
//                 key={`${plan.title}-${isYearly}`}
//                 title={plan.title}
//                 price={formatPrice(isYearly ? plan.yearly : plan.monthly)}
//                 features={plan.features}
//                 highlight={plan.highlight}
//                 amount={isYearly ? plan.yearly : plan.monthly}
//                 planTitle={plan.title}
//                 pages={plan.pages}
//                 isYearly={isYearly}
//                 onPaymentSuccess={handlePaymentSuccess}
//                 checkAuth={checkAuth}
//                 showModal={showModal}
//                 isEmbedded={isEmbedded} // Pass isEmbedded to PlanCard
//                 user={user} // Pass user to PlanCard
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       <Modal
//         isOpen={modalOpen}
//         onClose={() => setModalOpen(false)}
//         title='Payment Status'
//       >
//         <p>{modalMessage}</p>
//       </Modal>
//     </>
//   )
// }

// import React, { useState, useEffect } from 'react'
// import PlanCard from '../components/PlanCard'
// import Modal from '../components/Modal'
// import { Link } from 'react-router-dom'
// import axios from '../utils/axios'
// import DashboardNavbar from '../components/DashboardNavbar'
// import { useNavigate } from 'react-router-dom'

// export default function Pricing({ isEmbedded = false }) {
//   const [isYearly, setIsYearly] = useState(false)
//   const [modalOpen, setModalOpen] = useState(false)
//   const [modalMessage, setModalMessage] = useState('')
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const navigate = useNavigate()

//   const plans = [
//     {
//       title: 'Pro',
//       monthly: 9.99,
//       yearly: 99.99,
//       pages: 200,
//       features: [
//         'Generate 200-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//       highlight: true,
//     },
//     {
//       title: 'Premium',
//       monthly: 29.99,
//       yearly: 299.99,
//       pages: 500,
//       features: [
//         'Generate 500-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//     },
//     {
//       title: 'Elite',
//       monthly: 59.99,
//       yearly: 599.99,
//       pages: 1000,
//       features: [
//         'Generate 1000-page eBook',
//         'Ultra HD Book Cover',
//         'Advanced WYSIWYG Editor',
//         'PDF & EPUB Export',
//         'Priority Support',
//       ],
//     },
//   ]

//   // Load user data and PayPal SDK
//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const response = await axios.get('/api/auth/me')
//         if (response.data.authenticated && response.data.user) {
//           setUser(response.data.user)
//         } else if (!isEmbedded) {
//           // Only redirect if NOT embedded in home page
//           console.log('User not authenticated, redirecting to login...')
//           navigate('/auth')
//         }
//         // If embedded in home page, just continue without user
//       } catch (error) {
//         console.error('Auth check failed:', error)
//         if (!isEmbedded) {
//           // Only redirect if NOT embedded in home page
//           navigate('/auth')
//         }
//       } finally {
//         setLoading(false)
//       }
//     }

//     checkAuth()

//     // Load PayPal SDK
//     if (!window.paypal) {
//       const script = document.createElement('script')
//       script.src = `https://www.paypal.com/sdk/js?client-id=${
//         import.meta.env.VITE_PAYPAL_CLIENT_ID
//       }&currency=USD`
//       document.head.appendChild(script)
//     }
//   }, [navigate, isEmbedded])

//   // Show loading while checking authentication (only for standalone page)
//   if (loading && !isEmbedded) {
//     return (
//       <div className='min-h-screen flex items-center justify-center bg-gray-50'>
//         <div className='text-center'>
//           <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto'></div>
//           <p className='mt-4 text-gray-600'>Checking authentication...</p>
//         </div>
//       </div>
//     )
//   }

//   // Handle logout for navbar
//   const handleLogout = async () => {
//     try {
//       await axios.post('/api/auth/logout')
//       navigate('/auth')
//     } catch (error) {
//       console.error('Logout error:', error)
//       navigate('/auth')
//     }
//   }

//   const showModal = (message) => {
//     setModalMessage(message)
//     setModalOpen(true)
//   }

//   const checkAuth = async () => {
//     try {
//       const response = await axios.get('/api/auth/me')
//       return response.data.authenticated ? response.data.user : null
//     } catch (error) {
//       console.error('Auth check failed:', error)
//       return null
//     }
//   }

//   const handlePaymentSuccess = async (orderData, plan, userId) => {
//     try {
//       const response = await axios.post('/api/payments/success', {
//         orderId: orderData.id,
//         planTitle: plan.title,
//         pages: plan.pages,
//         userId: userId,
//         amount: orderData.purchase_units[0].amount.value,
//         billingCycle: isYearly ? 'yearly' : 'monthly',
//         paymentData: orderData,
//       })

//       if (response.data.success) {
//         showModal(
//           `🎉 Success! You've upgraded to ${plan.title} plan with ${plan.pages} pages. Redirecting...`
//         )
//         setTimeout(() => navigate('/dashboard'), 3000)
//       } else {
//         throw new Error(response.data.error)
//       }
//     } catch (error) {
//       console.error('Failed to update user:', error)
//       showModal(
//         'Payment successful! Please refresh the page to see your updated plan.'
//       )
//     }
//   }

//   const formatPrice = (amount) => `$${amount.toFixed(2)}`

//   // Get user's current plan from user data
//   const getUserCurrentPlan = () => {
//     if (!user) return null

//     // Check different possible fields where plan might be stored
//     return user.planType || user.plan || user.role || user.subscriptionType
//   }

//   const currentUserPlan = getUserCurrentPlan()

//   return (
//     <>
//       {/* Show DashboardNavbar only for standalone page, not when embedded */}
//       {!isEmbedded && <DashboardNavbar user={user} onLogout={handleLogout} />}

//       <div className='w-full bg-gray-50 py-16 px-4'>
//         <div className='max-w-7xl mx-auto'>
//           {/* Header section - Different headers for embedded vs standalone */}
//           <div className='relative mb-6'>
//             <h1 className='text-4xl font-bold text-gray-800 text-center'>
//               Choose Your Plan
//             </h1>
//             {!isEmbedded ? (
//               // Standalone page - show "Back to Dashboard"
//               <div className='absolute right-0 top-0'>
//                 <Link
//                   to='/dashboard'
//                   className='bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition whitespace-nowrap'
//                 >
//                   &larr; Back to Dashboard
//                 </Link>
//               </div>
//             ) : (
//               // Embedded in home page - show "Get Started" message
//               <div className='text-center mt-4'>
//                 <p className='text-lg text-gray-600'>
//                   Ready to create amazing eBooks? Choose your plan and get
//                   started!
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Current Plan Indicator */}
//           {user && currentUserPlan && (
//             <div className='text-center mb-8'>
//               <div className='inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium'>
//                 <span className='mr-2'>🎯</span>
//                 Your Current Plan:{' '}
//                 <strong className='ml-1'>{currentUserPlan}</strong>
//               </div>
//             </div>
//           )}

//           {/* Toggle switch */}
//           <div className='flex justify-center items-center mb-12 mt-6 flex-wrap'>
//             <span className='text-sm text-gray-600 mr-2'>Monthly</span>
//             <label className='relative inline-flex items-center cursor-pointer'>
//               <input
//                 type='checkbox'
//                 className='sr-only peer'
//                 checked={isYearly}
//                 onChange={() => setIsYearly(!isYearly)}
//               />
//               <div className='w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition' />
//               <div className='absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transform peer-checked:translate-x-full transition' />
//             </label>
//             <span className='text-sm text-gray-600 ml-2'>
//               Yearly <span className='text-green-500'>(Save 30%)</span>
//             </span>
//           </div>

//           {/* Pricing Cards */}
//           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
//             {plans.map((plan, index) => (
//               <PlanCard
//                 key={`${plan.title}-${isYearly}`}
//                 title={plan.title}
//                 price={formatPrice(isYearly ? plan.yearly : plan.monthly)}
//                 features={plan.features}
//                 highlight={plan.highlight}
//                 amount={isYearly ? plan.yearly : plan.monthly}
//                 planTitle={plan.title}
//                 pages={plan.pages}
//                 isYearly={isYearly}
//                 onPaymentSuccess={handlePaymentSuccess}
//                 checkAuth={checkAuth}
//                 showModal={showModal}
//                 isEmbedded={isEmbedded}
//                 user={user}
//                 userPlan={currentUserPlan} // Pass user's current plan
//                 isCurrentPlan={currentUserPlan === plan.title} // Pass if this is user's current plan
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       <Modal
//         isOpen={modalOpen}
//         onClose={() => setModalOpen(false)}
//         title='Payment Status'
//       >
//         <p>{modalMessage}</p>
//       </Modal>
//     </>
//   )
// }

// import React, { useState, useEffect } from 'react'
// import PlanCard from '../components/PlanCard'
// import Modal from '../components/Modal'
// import { Link } from 'react-router-dom'
// import axios from '../utils/axios'
// import DashboardNavbar from '../components/DashboardNavbar'
// import { useNavigate } from 'react-router-dom'

// export default function Pricing({ isEmbedded = false }) {
//   const [isYearly, setIsYearly] = useState(false)
//   const [modalOpen, setModalOpen] = useState(false)
//   const [modalMessage, setModalMessage] = useState('')
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const navigate = useNavigate()

//   const plans = [
//     {
//       title: 'Pro',
//       monthly: 9.99,
//       yearly: 99.99,
//       pages: 200,
//       features: [
//         'Generate 200-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//       highlight: true,
//     },
//     {
//       title: 'Premium',
//       monthly: 29.99,
//       yearly: 299.99,
//       pages: 500,
//       features: [
//         'Generate 500-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//     },
//     {
//       title: 'Elite',
//       monthly: 59.99,
//       yearly: 599.99,
//       pages: 1000,
//       features: [
//         'Generate 1000-page eBook',
//         'Ultra HD Book Cover',
//         'Advanced WYSIWYG Editor',
//         'PDF & EPUB Export',
//         'Priority Support',
//       ],
//     },
//   ]

//   // Load user data and PayPal SDK
//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const response = await axios.get('/api/auth/me')
//         if (response.data.authenticated && response.data.user) {
//           setUser(response.data.user)
//           console.log(response.data.user)
//         } else if (!isEmbedded) {
//           // Only redirect if NOT embedded in home page
//           console.log('User not authenticated, redirecting to login...')
//           navigate('/auth')
//         }
//         // If embedded in home page, just continue without user
//       } catch (error) {
//         console.error('Auth check failed:', error)
//         if (!isEmbedded) {
//           // Only redirect if NOT embedded in home page
//           navigate('/auth')
//         }
//       } finally {
//         setLoading(false)
//       }
//     }

//     checkAuth()

//     // Load PayPal SDK
//     if (!window.paypal) {
//       const script = document.createElement('script')
//       script.src = `https://www.paypal.com/sdk/js?client-id=${
//         import.meta.env.VITE_PAYPAL_CLIENT_ID
//       }&currency=USD`
//       document.head.appendChild(script)
//     }
//   }, [navigate, isEmbedded])

//   // Show loading while checking authentication (only for standalone page)
//   if (loading && !isEmbedded) {
//     return (
//       <div className='min-h-screen flex items-center justify-center bg-gray-50'>
//         <div className='text-center'>
//           <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto'></div>
//           <p className='mt-4 text-gray-600'>Checking authentication...</p>
//         </div>
//       </div>
//     )
//   }

//   // Handle logout for navbar
//   const handleLogout = async () => {
//     try {
//       await axios.post('/api/auth/logout')
//       navigate('/auth')
//     } catch (error) {
//       console.error('Logout error:', error)
//       navigate('/auth')
//     }
//   }

//   const showModal = (message) => {
//     setModalMessage(message)
//     setModalOpen(true)
//   }

//   const checkAuth = async () => {
//     try {
//       const response = await axios.get('/api/auth/me')
//       return response.data.authenticated ? response.data.user : null
//     } catch (error) {
//       console.error('Auth check failed:', error)
//       return null
//     }
//   }

//   const handlePaymentSuccess = async (orderData, plan, userId) => {
//     try {
//       const response = await axios.post('/api/payments/success', {
//         orderId: orderData.id,
//         planTitle: plan.title,
//         pages: plan.pages,
//         userId: userId,
//         amount: orderData.purchase_units[0].amount.value,
//         billingCycle: isYearly ? 'yearly' : 'monthly',
//         paymentData: orderData,
//       })

//       if (response.data.success) {
//         showModal(
//           `🎉 Success! You've upgraded to ${plan.title} plan with ${plan.pages} pages. Redirecting...`
//         )
//         setTimeout(() => navigate('/dashboard'), 3000)
//       } else {
//         throw new Error(response.data.error)
//       }
//     } catch (error) {
//       console.error('Failed to update user:', error)
//       showModal(
//         'Payment successful! Please refresh the page to see your updated plan.'
//       )
//     }
//   }

//   const formatPrice = (amount) => `$${amount.toFixed(2)}`
//   // console.log(user.planType)
//   // Get user's current plan from user data
//   const getUserCurrentPlan = () => {
//     if (!user) return null

//     // Check the planType field from your user model
//     // Convert to lowercase to match your plan titles
//     const planType = user.planType?.toLowerCase()

//     if (planType) {
//       // Map your plan types to the plan titles
//       const planMap = {
//         pro: 'Pro',
//         premium: 'Premium',
//         elite: 'Elite',
//         free: 'Free',
//       }

//       return (
//         planMap[planType] ||
//         planType.charAt(0).toUpperCase() + planType.slice(1)
//       )
//     }

//     return null
//   }

//   const currentUserPlan = getUserCurrentPlan()

//   return (
//     <>
//       {/* Show DashboardNavbar only for standalone page, not when embedded */}
//       {!isEmbedded && <DashboardNavbar user={user} onLogout={handleLogout} />}

//       <div className='w-full bg-gray-50 py-16 px-4'>
//         <div className='max-w-7xl mx-auto'>
//           {/* Header section - Different headers for embedded vs standalone */}
//           <div className='relative mb-6'>
//             <h1 className='text-4xl font-bold text-gray-800 text-center'>
//               Choose Your Plan
//             </h1>
//             {!isEmbedded ? (
//               // Standalone page - show "Back to Dashboard"
//               <div className='absolute right-0 top-0'>
//                 <Link
//                   to='/dashboard'
//                   className='bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition whitespace-nowrap'
//                 >
//                   &larr; Back to Dashboard
//                 </Link>
//               </div>
//             ) : (
//               // Embedded in home page - show "Get Started" message
//               <div className='text-center mt-4'>
//                 <p className='text-lg text-gray-600'>
//                   Ready to create amazing eBooks? Choose your plan and get
//                   started!
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Current Plan Indicator */}
//           {user && currentUserPlan && (
//             <div className='text-center mb-8'>
//               <div className='inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium'>
//                 <span className='mr-2'>🎯</span>
//                 Your Current Plan:{' '}
//                 <strong className='ml-1'>{currentUserPlan}</strong>
//                 {user.remainingPages && (
//                   <span className='ml-2 text-green-600'>
//                     ({user.remainingPages} pages remaining)
//                   </span>
//                 )}
//               </div>
//             </div>
//           )}

//           {/* Toggle switch */}
//           <div className='flex justify-center items-center mb-12 mt-6 flex-wrap'>
//             <span className='text-sm text-gray-600 mr-2'>Monthly</span>
//             <label className='relative inline-flex items-center cursor-pointer'>
//               <input
//                 type='checkbox'
//                 className='sr-only peer'
//                 checked={isYearly}
//                 onChange={() => setIsYearly(!isYearly)}
//               />
//               <div className='w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition' />
//               <div className='absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transform peer-checked:translate-x-full transition' />
//             </label>
//             <span className='text-sm text-gray-600 ml-2'>
//               Yearly <span className='text-green-500'>(Save 30%)</span>
//             </span>
//           </div>

//           {/* Pricing Cards */}
//           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
//             {plans.map((plan, index) => (
//               <PlanCard
//                 key={`${plan.title}-${isYearly}`}
//                 title={plan.title}
//                 price={formatPrice(isYearly ? plan.yearly : plan.monthly)}
//                 features={plan.features}
//                 highlight={plan.highlight}
//                 amount={isYearly ? plan.yearly : plan.monthly}
//                 planTitle={plan.title}
//                 pages={plan.pages}
//                 isYearly={isYearly}
//                 onPaymentSuccess={handlePaymentSuccess}
//                 checkAuth={checkAuth}
//                 showModal={showModal}
//                 isEmbedded={isEmbedded}
//                 user={user}
//                 userPlan={currentUserPlan}
//                 isCurrentPlan={currentUserPlan === plan.title}
//               />
//             ))}
//           </div>

//           {/* Debug info - remove in production */}
//           {process.env.NODE_ENV === 'development' && user && (
//             <div className='mt-8 p-4 bg-yellow-100 rounded-lg'>
//               <h3 className='font-bold'>Debug Info:</h3>
//               <p>User planType: {user.planType}</p>
//               <p>Current plan: {currentUserPlan}</p>
//               <p>User object: {JSON.stringify(user, null, 2)}</p>
//             </div>
//           )}
//         </div>
//       </div>

//       <Modal
//         isOpen={modalOpen}
//         onClose={() => setModalOpen(false)}
//         title='Payment Status'
//       >
//         <p>{modalMessage}</p>
//       </Modal>
//     </>
//   )
// }

import React, { useState, useEffect } from 'react'
import PlanCard from '../components/PlanCard'
import Modal from '../components/Modal'
import { Link } from 'react-router-dom'
import axios from '../utils/axios'
import DashboardNavbar from '../components/DashboardNavbar'
import { useNavigate } from 'react-router-dom'

export default function Pricing({ isEmbedded = false }) {
  const [isYearly, setIsYearly] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalMessage, setModalMessage] = useState('')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const plans = [
    {
      title: 'Pro',
      monthly: 9.99,
      yearly: 99.99,
      pages: 200,
      features: [
        'Generate 200-page eBook',
        'HD Book Cover',
        'WYSIWYG Editor',
        'PDF Download',
        'Table of Contents',
      ],
    },
    {
      title: 'Premium',
      monthly: 29.99,
      yearly: 299.99,
      pages: 500,
      features: [
        'Generate 500-page eBook',
        'HD Book Cover',
        'WYSIWYG Editor',
        'PDF Download',
        'Table of Contents',
      ],
    },
    {
      title: 'Elite',
      monthly: 59.99,
      yearly: 599.99,
      pages: 1000,
      features: [
        'Generate 1000-page eBook',
        'Ultra HD Book Cover',
        'Advanced WYSIWYG Editor',
        'PDF & EPUB Export',
        'Priority Support',
      ],
    },
  ]

  // Load user data and PayPal SDK
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get('/api/auth/me')
        if (response.data.authenticated && response.data.user) {
          setUser(response.data.user)
        } else if (!isEmbedded) {
          // Only redirect if NOT embedded in home page
          console.log('User not authenticated, redirecting to login...')
          navigate('/auth')
        }
        // If embedded in home page, just continue without user
      } catch (error) {
        console.error('Auth check failed:', error)
        if (!isEmbedded) {
          // Only redirect if NOT embedded in home page
          navigate('/auth')
        }
      } finally {
        setLoading(false)
      }
    }

    checkAuth()

    // Load PayPal SDK
    if (!window.paypal) {
      const script = document.createElement('script')
      script.src = `https://www.paypal.com/sdk/js?client-id=${
        import.meta.env.VITE_PAYPAL_CLIENT_ID
      }&currency=USD`
      document.head.appendChild(script)
    }
  }, [navigate, isEmbedded])

  // Show loading while checking authentication (only for standalone page)
  if (loading && !isEmbedded) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-gray-50'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto'></div>
          <p className='mt-4 text-gray-600'>Checking authentication...</p>
        </div>
      </div>
    )
  }

  // Handle logout for navbar
  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout')
      navigate('/auth')
    } catch (error) {
      console.error('Logout error:', error)
      navigate('/auth')
    }
  }

  const showModal = (message) => {
    setModalMessage(message)
    setModalOpen(true)
  }

  const checkAuth = async () => {
    try {
      const response = await axios.get('/api/auth/me')
      return response.data.authenticated ? response.data.user : null
    } catch (error) {
      console.error('Auth check failed:', error)
      return null
    }
  }

  const handlePaymentSuccess = async (orderData, plan, userId) => {
    try {
      const response = await axios.post('/api/payments/success', {
        orderId: orderData.id,
        planTitle: plan.title,
        pages: plan.pages,
        userId: userId,
        amount: orderData.purchase_units[0].amount.value,
        billingCycle: isYearly ? 'yearly' : 'monthly',
        paymentData: orderData,
      })

      if (response.data.success) {
        showModal(
          `🎉 Success! You've upgraded to ${plan.title} plan with ${plan.pages} pages. Redirecting...`
        )
        setTimeout(() => navigate('/dashboard'), 3000)
      } else {
        throw new Error(response.data.error)
      }
    } catch (error) {
      console.error('Failed to update user:', error)
      showModal(
        'Payment successful! Please refresh the page to see your updated plan.'
      )
    }
  }

  const formatPrice = (amount) => `$${amount.toFixed(2)}`

  // Get user's current plan from user data
  const getUserCurrentPlan = () => {
    if (!user) return null

    // Check the planType field from your user model
    const planType = user.planType?.toLowerCase()

    if (planType) {
      // Map your plan types to the plan titles
      const planMap = {
        pro: 'Pro',
        premium: 'Premium',
        elite: 'Elite',
        free: 'Free',
      }

      return (
        planMap[planType] ||
        planType.charAt(0).toUpperCase() + planType.slice(1)
      )
    }

    return null
  }

  const currentUserPlan = getUserCurrentPlan()

  return (
    <>
      {/* Show DashboardNavbar only for standalone page, not when embedded */}
      {!isEmbedded && <DashboardNavbar user={user} onLogout={handleLogout} />}

      <div className='w-full bg-gray-50 py-16 px-4'>
        <div className='max-w-7xl mx-auto'>
          {/* Header section - Different headers for embedded vs standalone */}
          <div className='relative mb-6'>
            <h1 className='text-4xl font-bold text-gray-800 text-center'>
              Choose Your Plan
            </h1>
            {!isEmbedded ? (
              // Standalone page - show "Back to Dashboard"
              <div className='absolute right-0 top-0'>
                <Link
                  to='/dashboard'
                  className='bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition whitespace-nowrap'
                >
                  &larr; Back to Dashboard
                </Link>
              </div>
            ) : (
              // Embedded in home page - show "Get Started" message
              <div className='text-center mt-4'>
                <p className='text-lg text-gray-600'>
                  Ready to create amazing eBooks? Choose your plan and get
                  started!
                </p>
              </div>
            )}
          </div>

          {/* Current Plan Indicator */}
          {user && currentUserPlan && (
            <div className='text-center mb-8'>
              <div className='inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium'>
                <span className='mr-2'>🎯</span>
                Your Current Plan:{' '}
                <strong className='ml-1'>{currentUserPlan}</strong>
                {user.remainingPages && (
                  <span className='ml-2 text-green-600'>
                    ({user.remainingPages} pages remaining)
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Toggle switch */}
          <div className='flex justify-center items-center mb-12 mt-6 flex-wrap'>
            <span className='text-sm text-gray-600 mr-2'>Monthly</span>
            <label className='relative inline-flex items-center cursor-pointer'>
              <input
                type='checkbox'
                className='sr-only peer'
                checked={isYearly}
                onChange={() => setIsYearly(!isYearly)}
              />
              <div className='w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition' />
              <div className='absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transform peer-checked:translate-x-full transition' />
            </label>
            <span className='text-sm text-gray-600 ml-2'>
              Yearly <span className='text-green-500'>(Save 30%)</span>
            </span>
          </div>

          {/* Pricing Cards */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {plans.map((plan, index) => (
              <PlanCard
                key={`${plan.title}-${isYearly}`}
                title={plan.title}
                price={formatPrice(isYearly ? plan.yearly : plan.monthly)}
                features={plan.features}
                amount={isYearly ? plan.yearly : plan.monthly}
                planTitle={plan.title}
                pages={plan.pages}
                isYearly={isYearly}
                onPaymentSuccess={handlePaymentSuccess}
                checkAuth={checkAuth}
                showModal={showModal}
                isEmbedded={isEmbedded}
                user={user}
                userPlan={currentUserPlan}
                isCurrentPlan={currentUserPlan === plan.title}
              />
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title='Payment Status'
      >
        <p>{modalMessage}</p>
      </Modal>
    </>
  )
}
