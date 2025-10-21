// routes/affiliates.ts
import express = require('express')
const getAffiliateAnalytics = require('../controller/affiliateAnalyticsController')
const authenticateAffiliate = require('../middleware/affiliateAuth')
// import { getAffiliateProfile } from '../controllers/affiliateController';
const mongoose = require('mongoose')
const Affiliate = require('../models/Affiliate')
const AffiliateClick = require('../models/AffiliateClick')
const AffiliateReferral = require('../models/AffiliateReferal')
const router = express.Router()

router.get(
  '/me',
  authenticateAffiliate,
  async (req: express.Request, res: express.Response) => {
    try {
      // req.affiliate is set by the affiliateAuth middleware
      const affiliate = req.affiliate?.affiliateData

      if (!affiliate) {
        return res.status(401).json({
          success: false,
          error: 'Affiliate not authenticated',
        })
      }

      res.json({
        success: true,
        affiliate: {
          _id: affiliate._id,
          name: affiliate.name,
          email: affiliate.email,
          affiliateCode: affiliate.affiliateCode,
          website: affiliate.website,
          isVerified: affiliate.isVerified,
          createdAt: affiliate.createdAt,
          updatedAt: affiliate.updatedAt,
        },
      })
    } catch (error) {
      console.error('Error fetching affiliate profile:', error)
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)
// In your auth routes
router.post(
  '/affiliate-logout',
  (req: express.Request, res: express.Response) => {
    try {
      res.clearCookie('affiliate_token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
      })

      res.json({
        success: true,
        message: 'Logged out successfully',
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Logout failed',
      })
    }
  }
)
router.get('/analytics', authenticateAffiliate, getAffiliateAnalytics)

router.post(
  '/track-referral',
  async (req: express.Request, res: express.Response) => {
    try {
      const { affiliateCode, customerEmail, customerId } = req.body

      // Validate affiliate exists
      const affiliate = await Affiliate.findOne({ affiliateCode })
      if (!affiliate) {
        return res.status(400).json({
          success: false,
          error: 'Invalid affiliate code',
        })
      }

      // Create referral record
      const referral = new AffiliateReferral({
        affiliateCode,
        customerEmail,
        customerId: customerId
          ? new mongoose.Types.ObjectId(customerId)
          : undefined,
        referredAt: new Date(),
      })

      await referral.save()

      res.json({
        success: true,
        message: 'Referral tracked successfully',
      })
    } catch (error) {
      console.error('Error tracking referral:', error)
      res.status(500).json({
        success: false,
        error: 'Failed to track referral',
      })
    }
  }
)
// routes/affiliates.ts - Updated track-click endpoint
// router.post(
//   '/track-click',
//   async (req: express.Request, res: express.Response) => {
//     try {
//       const { affiliateCode } = req.body

//       // Validate affiliate exists
//       const affiliate = await Affiliate.findOne({ affiliateCode })
//       if (!affiliate) {
//         return res.status(400).json({
//           success: false,
//           error: 'Invalid affiliate code',
//         })
//       }

//       // Prevent duplicate clicks from same IP within 5 minutes
//       const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000)

//       const recentClick = await AffiliateClick.findOne({
//         affiliateCode,
//         ipAddress: req.ip,
//         createdAt: { $gte: fiveMinutesAgo },
//       })

//       if (recentClick) {
//         console.log('🔄 Duplicate click prevented from IP:', req.ip)
//         return res.json({
//           success: true,
//           message: 'Click already tracked recently',
//           duplicate: true,
//         })
//       }

//       // Create click record
//       const click = new AffiliateClick({
//         affiliateCode,
//         ipAddress: req.ip,
//         userAgent: req.get('User-Agent'),
//         referrer: req.get('Referer'),
//       })

//       await click.save()

//       console.log('✅ New click tracked for affiliate:', affiliateCode)

//       res.json({
//         success: true,
//         message: 'Click tracked successfully',
//         duplicate: false,
//       })
//     } catch (error) {
//       console.error('Error tracking click:', error)
//       res.status(500).json({
//         success: false,
//         error: 'Failed to track click',
//       })
//     }
//   }
// )
// router.post(
//   '/track-click',
//   async (req: express.Request, res: express.Response) => {
//     try {
//       const { affiliateCode } = req.body

//       // Validate affiliate exists
//       const affiliate = await Affiliate.findOne({ affiliateCode })
//       if (!affiliate) {
//         return res.status(400).json({
//           success: false,
//           error: 'Invalid affiliate code',
//         })
//       }

//       // Prevent duplicate clicks from same IP within 5 minutes
//       const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000)

//       const recentClick = await AffiliateClick.findOne({
//         affiliateCode,
//         ipAddress: req.ip,
//         createdAt: { $gte: fiveMinutesAgo },
//       })

//       if (recentClick) {
//         console.log('🔄 Duplicate click prevented from IP:', req.ip)
//         return res.json({
//           success: true,
//           message: 'Click already tracked recently',
//           duplicate: true,
//         })
//       }

//       // Create click record
//       const click = new AffiliateClick({
//         affiliateCode,
//         ipAddress: req.ip,
//         userAgent: req.get('User-Agent'),
//         referrer: req.get('Referer'),
//       })

//       await click.save()

//       console.log('✅ New click tracked for affiliate:', affiliateCode)

//       res.json({
//         success: true,
//         message: 'Click tracked successfully',
//         duplicate: false,
//       })
//     } catch (error) {
//       console.error('Error tracking click:', error)
//       res.status(500).json({
//         success: false,
//         error: 'Failed to track click',
//       })
//     }
//   }
// )

// In your affiliateRoutes.ts - update the track-click function
router.post(
  '/track-click',
  async (req: express.Request, res: express.Response) => {
    try {
      const { affiliateCode } = req.body

      console.log('🟡 TRACK-CLICK REQUEST RECEIVED:', {
        affiliateCode,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        referrer: req.get('Referer'),
        timestamp: new Date().toISOString(),
      })

      if (!affiliateCode) {
        return res.status(400).json({
          success: false,
          error: 'Affiliate code is required',
        })
      }

      // Verify affiliate exists
      const affiliate = await Affiliate.findOne({ affiliateCode })
      if (!affiliate) {
        console.log('❌ Affiliate not found:', affiliateCode)
        return res.status(404).json({
          success: false,
          error: 'Invalid affiliate code',
        })
      }

      // Get client IP
      const clientIP =
        req.ip ||
        req.connection.remoteAddress ||
        req.socket.remoteAddress ||
        (req.headers['x-forwarded-for'] as string)?.split(',')[0] ||
        'unknown'

      console.log(
        '🔍 Checking for duplicate clicks - IP:',
        clientIP,
        'Affiliate:',
        affiliateCode
      )

      // Check for recent click from same IP for same affiliate (within 1 hour)
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
      const existingClick = await AffiliateClick.findOne({
        affiliateCode,
        ipAddress: clientIP,
        createdAt: { $gte: oneHourAgo },
      })

      if (existingClick) {
        console.log(
          '🔄 DUPLICATE CLICK - Not counting. Existing click:',
          existingClick.createdAt
        )
        return res.json({
          success: true,
          message: 'Click already tracked recently',
          duplicate: true,
        })
      }

      // Create click record
      const click = new AffiliateClick({
        affiliateCode,
        ipAddress: clientIP,
        userAgent: req.get('User-Agent'),
        referrer: req.get('Referer'),
      })

      await click.save()

      console.log(
        '✅ NEW CLICK TRACKED - Affiliate:',
        affiliateCode,
        'IP:',
        clientIP
      )

      res.json({
        success: true,
        message: 'Click tracked successfully',
        duplicate: false,
      })
    } catch (error: any) {
      console.error('❌ Track click error:', error)
      res.status(500).json({
        success: false,
        error: 'Failed to track click',
      })
    }
  }
)

// Track affiliate referral when user registers
router.post(
  '/track-referral',
  async (req: express.Request, res: express.Response) => {
    try {
      const { affiliateCode, customerEmail, customerId } = req.body

      // Validate affiliate exists
      const affiliate = await Affiliate.findOne({ affiliateCode })
      if (!affiliate) {
        return res.status(400).json({
          success: false,
          error: 'Invalid affiliate code',
        })
      }

      // Check if referral already exists for this customer
      const existingReferral = await AffiliateReferral.findOne({
        customerId: new mongoose.Types.ObjectId(customerId),
      })

      if (existingReferral) {
        return res.json({
          success: true,
          message: 'Referral already exists for this customer',
          duplicate: true,
        })
      }

      // Create referral record
      const referral = new AffiliateReferral({
        affiliateCode,
        customerId: new mongoose.Types.ObjectId(customerId),
        customerEmail,
        referredAt: new Date(),
      })

      await referral.save()

      console.log('✅ New referral tracked:', {
        affiliateCode,
        customerEmail,
        customerId,
      })

      res.json({
        success: true,
        message: 'Referral tracked successfully',
        referralId: referral._id,
      })
    } catch (error) {
      console.error('Error tracking referral:', error)
      res.status(500).json({
        success: false,
        error: 'Failed to track referral',
      })
    }
  }
)

// Track conversion when referred customer purchases
router.post(
  '/track-conversion',
  async (req: express.Request, res: express.Response) => {
    try {
      const { customerId, plan } = req.body

      const commissionRates: Record<string, number> = {
        pro: 20,
        premium: 40,
        elite: 80,
      }

      // Find the referral for this customer
      const referral = await AffiliateReferral.findOne({
        customerId: new mongoose.Types.ObjectId(customerId),
      })

      if (!referral) {
        return res.status(404).json({
          success: false,
          error: 'No referral found for this customer',
        })
      }

      // Update referral with conversion details
      referral.hasConverted = true
      referral.convertedAt = new Date()
      referral.conversionPlan = plan
      referral.commission = commissionRates[plan] || 0

      await referral.save()

      console.log('✅ Conversion tracked:', {
        affiliateCode: referral.affiliateCode,
        customerId,
        plan,
        commission: referral.commission,
      })

      res.json({
        success: true,
        message: 'Conversion tracked successfully',
        commission: referral.commission,
        affiliateCode: referral.affiliateCode,
      })
    } catch (error) {
      console.error('Error tracking conversion:', error)
      res.status(500).json({
        success: false,
        error: 'Failed to track conversion',
      })
    }
  }
)
router.get('/profile', authenticateAffiliate, async (req, res) => {
  try {
    const affiliate = await Affiliate.findById(
      req.affiliate?.affiliateId
    ).select('name email affiliateCode paypalEmail createdAt')

    if (!affiliate) {
      return res.status(404).json({
        success: false,
        error: 'Affiliate not found',
      })
    }

    res.json({
      success: true,
      affiliate,
    })
  } catch (error) {
    console.error('Error fetching affiliate profile:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch profile data',
    })
  }
})

// Update PayPal email
router.put('/paypal-email', authenticateAffiliate, async (req, res) => {
  try {
    const { paypalEmail } = req.body

    // Validation
    if (!paypalEmail) {
      return res.status(400).json({
        success: false,
        error: 'PayPal email is required',
      })
    }

    // Basic email validation
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
    if (!emailRegex.test(paypalEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address',
      })
    }

    // Update PayPal email
    const updatedAffiliate = await Affiliate.findByIdAndUpdate(
      req.affiliate?.affiliateId,
      { paypalEmail },
      {
        new: true,
        runValidators: true,
      }
    ).select('name email affiliateCode paypalEmail')

    res.json({
      success: true,
      message: 'PayPal email updated successfully',
      affiliate: updatedAffiliate,
    })
  } catch (error: any) {
    console.error('Error updating PayPal email:', error)

    // Handle duplicate email error if you want PayPal email to be unique
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'This PayPal email is already registered',
      })
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address',
      })
    }

    res.status(500).json({
      success: false,
      error: 'Failed to update PayPal email',
    })
  }
})

module.exports = router
