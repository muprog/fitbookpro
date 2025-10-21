// import { FaStripe, FaPaypal } from 'react-icons/fa';

// export default function PlanCard({
//   title,
//   price,
//   features,
//   highlight,
//   onStripeSubscribe,
//   onPaypalSubscribe,
//   loadingStripe,
//   loadingPaypal,
// }) {
//   return (
//     <div
//       className={`border rounded-2xl p-6 shadow-sm transition transform hover:scale-105 ${
//         highlight ? 'border-blue-600 shadow-md' : 'border-gray-200'
//       } bg-white`}
//     >
//       <h3 className="text-xl font-bold mb-2 text-center">{title}</h3>
//       <p className="text-3xl font-semibold text-blue-600 text-center mb-4">
//         {price}
//       </p>

//       <ul className="mb-6 space-y-2 text-gray-700">
//         {features.map((feature, index) => (
//           <li key={index} className="flex items-start gap-2">
//             ✅ <span>{feature}</span>
//           </li>
//         ))}
//       </ul>

//       <div className="flex flex-col sm:flex-row gap-3">
//         {/* <button
//           onClick={onStripeSubscribe}
//           disabled={loadingStripe}
//           className={`flex items-center justify-center gap-2 w-full sm:w-1/2 py-2 rounded-lg text-white font-medium ${
//             highlight
//               ? 'bg-blue-600 hover:bg-blue-700'
//               : 'bg-gray-700 hover:bg-gray-800'
//           } ${loadingStripe ? 'opacity-50 cursor-not-allowed' : ''}`}
//         >
//           <FaStripe size={20} />
//           {loadingStripe ? 'Processing...' : 'Pay with Stripe'}
//         </button> */}

//         <button
//           onClick={onPaypalSubscribe}
//           disabled={loadingPaypal}
//           className={`flex items-center justify-center gap-2 w-full sm:w-1/2 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white font-medium ${
//             loadingPaypal ? 'opacity-50 cursor-not-allowed' : ''
//           }`}
//         >
//           <FaPaypal size={20} />
//           {loadingPaypal ? 'Processing...' : 'Pay with PayPal'}
//         </button>
//       </div>
//     </div>
//   );
// }

// import { useEffect, useRef } from 'react'
// import { FaPaypal } from 'react-icons/fa'

// export default function PlanCard({
//   title,
//   price,
//   features,
//   highlight,
//   amount,
//   planTitle,
//   pages,
//   isYearly,
//   onPaymentSuccess,
//   checkAuth,
//   showModal,
//   user,
//   userPlan,
//   isCurrentPlan,
// }) {
//   const buttonContainerRef = useRef(null)
//   const paypalButtonRef = useRef(null)

//   useEffect(() => {
//     let mounted = true

//     const initializePayPal = async () => {
//       if (!mounted || !buttonContainerRef.current) return

//       try {
//         // Check authentication first
//         const user = await checkAuth()
//         if (!user) {
//           showLoginFirstButton()
//           return
//         }

//         // If this is user's current plan, show current plan button instead of PayPal
//         if (isCurrentPlan) {
//           showCurrentPlanButton()
//           return
//         }

//         // Wait for PayPal SDK to load
//         if (!window.paypal) {
//           setTimeout(() => {
//             if (mounted && !window.paypal) {
//               showFallbackButton()
//             }
//           }, 5000)
//           return
//         }

//         // Clear container
//         buttonContainerRef.current.innerHTML = ''

//         // Create PayPal button
//         const button = window.paypal.Buttons({
//           style: {
//             shape: 'rect',
//             color: 'gold',
//             layout: 'vertical',
//             label: 'pay',
//             height: 45,
//             tagline: false,
//           },

//           createOrder: function (data, actions) {
//             return actions.order.create({
//               intent: 'CAPTURE',
//               purchase_units: [
//                 {
//                   amount: {
//                     currency_code: 'USD',
//                     value: amount.toFixed(2),
//                   },
//                   description: `${planTitle} Plan - ${
//                     isYearly ? 'yearly' : 'monthly'
//                   } subscription`,
//                 },
//               ],
//             })
//           },

//           onApprove: async function (data, actions) {
//             try {
//               const orderDetails = await actions.order.capture()
//               const user = await checkAuth()

//               if (!user) {
//                 showModal('Please log in to complete your purchase.')
//                 return
//               }

//               await onPaymentSuccess(
//                 orderDetails,
//                 { title: planTitle, pages },
//                 user.id
//               )
//             } catch (error) {
//               console.error('Payment capture error:', error)
//               showModal('Payment processing failed. Please try again.')
//             }
//           },

//           onError: function (err) {
//             console.error('PayPal error:', err)
//             showModal('Payment failed. Please try again.')
//           },

//           onCancel: function (data) {
//             console.log('Payment cancelled by user')
//           },
//         })

//         if (button.isEligible()) {
//           button.render(buttonContainerRef.current).catch((error) => {
//             console.error('PayPal render error:', error)
//             showFallbackButton()
//           })
//           paypalButtonRef.current = button
//         } else {
//           showFallbackButton()
//         }
//       } catch (error) {
//         console.error('PayPal initialization error:', error)
//         showFallbackButton()
//       }
//     }

//     const showLoginFirstButton = () => {
//       if (!mounted || !buttonContainerRef.current) return

//       buttonContainerRef.current.innerHTML = `
//         <button class="login-first-btn w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center justify-center gap-2 transition-colors">
//           <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
//           </svg>
//           Login First
//         </button>
//       `

//       const loginBtn =
//         buttonContainerRef.current.querySelector('.login-first-btn')
//       if (loginBtn) {
//         loginBtn.onclick = () => {
//           showModal(
//             'Please log in to your account first to proceed with the payment.'
//           )
//         }
//       }
//     }

//     const showCurrentPlanButton = () => {
//       if (!mounted || !buttonContainerRef.current) return

//       buttonContainerRef.current.innerHTML = `
//         <button class="current-plan-btn w-full py-3 rounded-lg bg-green-500 text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-default">
//           <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
//           </svg>
//           Current Plan
//         </button>
//       `
//     }

//     const showFallbackButton = () => {
//       if (!mounted || !buttonContainerRef.current) return

//       buttonContainerRef.current.innerHTML = `
//         <button class="fallback-paypal-btn w-full py-3 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white font-medium flex items-center justify-center gap-2">
//           <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
//             <path d="M7.2 18c1.2 0 1.8-.6 1.8-1.8 0-1.2-.6-1.8-1.8-1.8-1.2 0-1.8.6-1.8 1.8 0 1.2.6 1.8 1.8 1.8zm10.2-7.2c1.2 0 1.8-.6 1.8-1.8 0-1.2-.6-1.8-1.8-1.8-1.2 0-1.8.6-1.8 1.8 0 1.2.6 1.8 1.8 1.8z"/>
//             <path d="M22.2 4.8c-1.2 0-2.4.6-2.4 1.8v12.6c0 1.2-1.2 2.4-2.4 2.4H6.6c-1.2 0-2.4-1.2-2.4-2.4v-9.6c0-1.2 1.2-2.4 2.4-2.4h15.6z"/>
//           </svg>
//           Pay with PayPal
//         </button>
//       `

//       const fallbackBtn = buttonContainerRef.current.querySelector(
//         '.fallback-paypal-btn'
//       )
//       if (fallbackBtn) {
//         fallbackBtn.onclick = async () => {
//           const user = await checkAuth()
//           if (!user) {
//             showModal(
//               'Please log in to your account first to proceed with the payment.'
//             )
//             return
//           }

//           // If this is user's current plan, don't show payment options
//           if (isCurrentPlan) {
//             return
//           }

//           showModal(
//             'Please refresh the page to load PayPal, or try another payment method.'
//           )
//         }
//       }
//     }

//     // Initialize PayPal with a small delay to ensure DOM is ready
//     const timer = setTimeout(initializePayPal, 100)

//     // Cleanup
//     return () => {
//       mounted = false
//       clearTimeout(timer)
//     }
//   }, [isCurrentPlan])

//   // Determine card styling based on user's current plan
//   const getCardStyles = () => {
//     if (isCurrentPlan) {
//       return 'border-2 border-green-500 shadow-lg bg-green-50' // Special styling for current plan
//     } else if (highlight) {
//       return 'border-2 border-blue-600 shadow-md bg-blue-50' // Recommended plan
//     } else {
//       return 'border border-gray-200 shadow-sm bg-white' // Regular plan
//     }
//   }

//   return (
//     <div
//       className={`rounded-2xl p-6 transition-all ${getCardStyles()} hover:shadow-lg relative`}
//     >
//       {/* Current Plan Badge */}
//       {isCurrentPlan && (
//         <div className='absolute -top-3 left-1/2 transform -translate-x-1/2'>
//           <span className='bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg'>
//             Your Plan
//           </span>
//         </div>
//       )}

//       {/* Recommended Badge */}
//       {highlight && !isCurrentPlan && (
//         <div className='absolute -top-3 left-1/2 transform -translate-x-1/2'>
//           <span className='bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg'>
//             Recommended
//           </span>
//         </div>
//       )}

//       <h3 className='text-xl font-bold mb-2 text-center'>{title}</h3>
//       <p className='text-3xl font-semibold text-blue-600 text-center mb-4'>
//         {price}
//       </p>

//       <ul className='mb-6 space-y-2 text-gray-700'>
//         {features.map((feature, index) => (
//           <li key={index} className='flex items-start gap-2'>
//             <span className='text-green-500'>✓</span>
//             <span>{feature}</span>
//           </li>
//         ))}
//       </ul>

//       <div className='w-full'>
//         <div
//           ref={buttonContainerRef}
//           className='w-full min-h-[45px] flex items-center justify-center'
//         >
//           <div className='text-gray-500 text-sm py-3'>Loading payment...</div>
//         </div>
//       </div>
//     </div>
//   )
// }

import { useEffect, useRef } from 'react'
import { FaPaypal } from 'react-icons/fa'

export default function PlanCard({
  title,
  price,
  features,
  amount,
  planTitle,
  pages,
  isYearly,
  onPaymentSuccess,
  checkAuth,
  showModal,
  user,
  userPlan,
  isCurrentPlan,
}) {
  const buttonContainerRef = useRef(null)
  const paypalButtonRef = useRef(null)

  useEffect(() => {
    let mounted = true

    const initializePayPal = async () => {
      if (!mounted || !buttonContainerRef.current) return

      try {
        // Check authentication first
        const user = await checkAuth()
        if (!user) {
          showLoginFirstButton()
          return
        }

        // Wait for PayPal SDK to load - even for current plan
        if (!window.paypal) {
          setTimeout(() => {
            if (mounted && !window.paypal) {
              showFallbackButton()
            }
          }, 5000)
          return
        }

        // Clear container
        buttonContainerRef.current.innerHTML = ''

        // Create PayPal button - even for current plan
        const button = window.paypal.Buttons({
          style: {
            shape: 'rect',
            color: isCurrentPlan ? 'silver' : 'gold', // Different color for current plan
            layout: 'vertical',
            label: isCurrentPlan ? 'subscribe' : 'pay',
            height: 45,
            tagline: false,
          },

          createOrder: function (data, actions) {
            return actions.order.create({
              intent: 'CAPTURE',
              purchase_units: [
                {
                  amount: {
                    currency_code: 'USD',
                    value: amount.toFixed(2),
                  },
                  description: `${planTitle} Plan - ${
                    isYearly ? 'yearly' : 'monthly'
                  } subscription`,
                },
              ],
            })
          },

          onApprove: async function (data, actions) {
            try {
              const orderDetails = await actions.order.capture()
              const user = await checkAuth()

              if (!user) {
                showModal('Please log in to complete your purchase.')
                return
              }

              await onPaymentSuccess(
                orderDetails,
                { title: planTitle, pages },
                user.id
              )
            } catch (error) {
              console.error('Payment capture error:', error)
              showModal('Payment processing failed. Please try again.')
            }
          },

          onError: function (err) {
            console.error('PayPal error:', err)
            showModal('Payment failed. Please try again.')
          },

          onCancel: function (data) {
            console.log('Payment cancelled by user')
          },
        })

        if (button.isEligible()) {
          button.render(buttonContainerRef.current).catch((error) => {
            console.error('PayPal render error:', error)
            showFallbackButton()
          })
          paypalButtonRef.current = button
        } else {
          showFallbackButton()
        }
      } catch (error) {
        console.error('PayPal initialization error:', error)
        showFallbackButton()
      }
    }

    const showLoginFirstButton = () => {
      if (!mounted || !buttonContainerRef.current) return

      buttonContainerRef.current.innerHTML = `
        <button class="login-first-btn w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center justify-center gap-2 transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
          Login First
        </button>
      `

      const loginBtn =
        buttonContainerRef.current.querySelector('.login-first-btn')
      if (loginBtn) {
        loginBtn.onclick = () => {
          showModal(
            'Please log in to your account first to proceed with the payment.'
          )
        }
      }
    }

    const showFallbackButton = () => {
      if (!mounted || !buttonContainerRef.current) return

      const buttonText = isCurrentPlan
        ? 'Manage Subscription'
        : 'Pay with PayPal'
      const buttonClass = isCurrentPlan
        ? 'bg-gray-600 hover:bg-gray-700'
        : 'bg-yellow-500 hover:bg-yellow-600'

      buttonContainerRef.current.innerHTML = `
        <button class="fallback-paypal-btn w-full py-3 rounded-lg ${buttonClass} text-white font-medium flex items-center justify-center gap-2">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.2 18c1.2 0 1.8-.6 1.8-1.8 0-1.2-.6-1.8-1.8-1.8-1.2 0-1.8.6-1.8 1.8 0 1.2.6 1.8 1.8 1.8zm10.2-7.2c1.2 0 1.8-.6 1.8-1.8 0-1.2-.6-1.8-1.8-1.8-1.2 0-1.8.6-1.8 1.8 0 1.2.6 1.8 1.8 1.8z"/>
            <path d="M22.2 4.8c-1.2 0-2.4.6-2.4 1.8v12.6c0 1.2-1.2 2.4-2.4 2.4H6.6c-1.2 0-2.4-1.2-2.4-2.4v-9.6c0-1.2 1.2-2.4 2.4-2.4h15.6z"/>
          </svg>
          ${buttonText}
        </button>
      `

      const fallbackBtn = buttonContainerRef.current.querySelector(
        '.fallback-paypal-btn'
      )
      if (fallbackBtn) {
        fallbackBtn.onclick = async () => {
          const user = await checkAuth()
          if (!user) {
            showModal(
              'Please log in to your account first to proceed with the payment.'
            )
            return
          }

          showModal(
            'Please refresh the page to load PayPal, or try another payment method.'
          )
        }
      }
    }

    // Initialize PayPal with a small delay to ensure DOM is ready
    const timer = setTimeout(initializePayPal, 100)

    // Cleanup
    return () => {
      mounted = false
      clearTimeout(timer)
    }
  }, [isCurrentPlan])

  // Determine card styling based on user's current plan
  const getCardStyles = () => {
    if (isCurrentPlan) {
      return 'border-2 border-green-500 shadow-lg bg-green-50' // Special styling for current plan
    } else {
      return 'border border-gray-200 shadow-sm bg-white hover:shadow-lg' // Regular plan
    }
  }

  return (
    <div
      className={`rounded-2xl p-6 transition-all ${getCardStyles()} relative`}
    >
      {/* Current Plan Badge */}
      {isCurrentPlan && (
        <div className='absolute -top-3 left-1/2 transform -translate-x-1/2'>
          <span className='bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg'>
            Your Plan
          </span>
        </div>
      )}

      <h3 className='text-xl font-bold mb-2 text-center'>{title}</h3>
      <p className='text-3xl font-semibold text-blue-600 text-center mb-4'>
        {price}
      </p>

      <ul className='mb-6 space-y-2 text-gray-700'>
        {features.map((feature, index) => (
          <li key={index} className='flex items-start gap-2'>
            <span className='text-green-500'>✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className='w-full'>
        <div
          ref={buttonContainerRef}
          className='w-full min-h-[45px] flex items-center justify-center'
        >
          <div className='text-gray-500 text-sm py-3'>Loading payment...</div>
        </div>
      </div>
    </div>
  )
}
