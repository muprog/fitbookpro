import express = require('express')
// const Request = require('express');
const User = require('../models/User')
const authenticateToken = require('../middleware/auth')
const router = express.Router()

interface PaymentSuccessRequest {
  orderId: string
  planTitle: string
  pages: number
  userId: string
  amount: string
  billingCycle: string
  paymentData: any
}

interface UpdateUserData {
  planType: string
  remainingPages: number
  paymentMethod: string
  lastPaymentDate: Date
  subscriptionStatus: string
  orderId: string
}

router.post('/success', authenticateToken, async (req, res) => {
  try {
    const { orderId, planTitle, pages, amount, billingCycle, paymentData } =
      req.body
    const userId = req.user?._id // From middleware

    // Process payment and update user
    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      })
    }

    // Update user plan
    user.planType = planTitle.toLowerCase()
    user.remainingPages = pages
    user.paymentMethod = 'paypal'
    user.lastPaymentDate = new Date()
    user.subscriptionStatus = 'active'

    await user.save()

    res.json({
      success: true,
      message: `Successfully upgraded to ${planTitle} plan`,
      user: {
        planType: user.planType,
        remainingPages: user.remainingPages,
      },
    })
  } catch (error) {
    console.error('Payment processing error:', error)
    res.status(500).json({
      success: false,
      error: 'Payment processing failed',
    })
  }
})

// Verify payment (optional - for additional security)
router.post('/verify', async (req: express.Request, res: express.Response) => {
  try {
    const { orderId } = req.body

    // Here you can add PayPal order verification
    // This would require making a server-to-server call to PayPal API
    // For now, we'll trust the frontend since the payment already went through PayPal

    res.json({
      verified: true,
      orderId: orderId,
    })
  } catch (error) {
    console.error('Payment verification error:', error)
    res.status(500).json({
      verified: false,
      error: 'Verification failed',
    })
  }
})

// Get user's current plan info
router.get(
  '/user-plan/:userId',
  async (req: express.Request, res: express.Response) => {
    try {
      const { userId } = req.params

      const user = await User.findById(userId).select(
        'planType remainingPages lastPaymentDate subscriptionStatus'
      )

      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found',
        })
      }

      res.json({
        success: true,
        plan: {
          planType: user.planType,
          remainingPages: user.remainingPages,
          lastPaymentDate: user.lastPaymentDate,
          subscriptionStatus: user.subscriptionStatus,
        },
      })
    } catch (error) {
      console.error('Get user plan error:', error)
      res.status(500).json({
        success: false,
        error: 'Failed to get user plan',
      })
    }
  }
)

module.exports = router
