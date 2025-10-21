import Request = require('express')

declare global {
  namespace Express {
    interface Request {
      logIn: (user: any, options: any, callback: (err: any) => void) => void
      // Or if you're using the newer passport types:
      login: (user: any, callback: (err: any) => void) => void
    }
  }
}
import Router = require('express')
const router = Router()
const { test } = require('../controller/authController')
const User = require('../models/User')
const Affiliate = require('../models/Affiliate')
// const { sendOTPEmail, sendWelcomeEmail } = require('../config/email')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const authenticateToken = require('../middleware/auth')
import express = require('express')
const nodemailer = require('nodemailer')
import crypto = require('crypto')
const passport = require('../config/passport') // Adjust path as needed
const AffiliateClick = require('../models/AffiliateClick')
const AffiliateReferral = require('../models/AffiliateReferal')

// Google OAuth routes
// router.get(
//   '/google',
//   passport.authenticate('google', {
//     scope: ['profile', 'email'],
//   })
// )

// router.get(
//   '/google/callback',
//   passport.authenticate('google', {
//     failureRedirect: `${process.env.CLIENT_URL}/auth?error=google_auth_failed`,
//     session: false,
//   }),
//   async (req: express.Request, res: express.Response) => {
//     try {
//       if (!req.user) {
//         return res.redirect(
//           `${process.env.CLIENT_URL}/auth?error=google_auth_failed`
//         )
//       }

//       // Generate JWT token for the user
//       const token = jwt.sign(
//         { userId: req.user._id, email: req.user.email },
//         process.env.JWT_SECRET,
//         { expiresIn: '7d' }
//       )

//       // Set HttpOnly cookie - USE CONSISTENT SETTINGS
//       res.cookie('token', token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === 'production',
//         sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//       })

//       // Redirect to dashboard
//       res.redirect(`${process.env.CLIENT_URL}/dashboard`)
//     } catch (error) {
//       console.error('💥 Google auth callback error:', error)
//       res.redirect(`${process.env.CLIENT_URL}/auth?error=auth_failed`)
//     }
//   }
// )

router.get(
  '/google',
  (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const refCode = req.query.ref as string
    const state = refCode ? `ref_${refCode}` : undefined

    passport.authenticate('google', {
      scope: ['profile', 'email'],
      state: state, // Pass referral code as state
    })(req, res, next)
  }
)

// router.get(
//   '/google/callback',
//   passport.authenticate('google', {
//     failureRedirect: `${process.env.CLIENT_URL}/auth?error=google_auth_failed`,
//     session: false,
//   }),
//   async (req: express.Request, res: express.Response) => {
//     try {
//       if (!req.user) {
//         return res.redirect(
//           `${process.env.CLIENT_URL}/auth?error=google_auth_failed`
//         )
//       }

//       const user = req.user as any

//       // Extract referral code from state parameter
//       const state = req.query.state as string
//       const affiliateCode =
//         state && state.startsWith('ref_') ? state.substring(4) : null

//       // CREATE AFFILIATE REFERRAL DIRECTLY FOR GOOGLE REGISTRATION
//       if (affiliateCode) {
//         console.log(
//           '🟡 Google OAuth: Creating affiliate referral for code:',
//           affiliateCode
//         )
//         try {
//           const Affiliate = require('../models/Affiliate')

//           const AffiliateClick = require('../models/AffiliateClick')

//           // Verify affiliate exists
//           const affiliate = await Affiliate.findOne({ affiliateCode })
//           if (!affiliate) {
//             console.log(
//               '❌ Google OAuth: Affiliate not found for code:',
//               affiliateCode
//             )
//           } else {
//             console.log('✅ Google OAuth: Affiliate found:', affiliate.email)

//             // Check if referral already exists for this customer
//             const existingReferral = await AffiliateReferral.findOne({
//               customerId: user._id,
//             })
//             if (existingReferral) {
//               console.log(
//                 '🔄 Google OAuth: Referral already exists for customer:',
//                 user.email
//               )
//             } else {
//               // Create referral record
//               const plan = await User.findOne({ email: user.email })
//               const referral = new AffiliateReferral({
//                 affiliateCode,
//                 customerId: user._id,
//                 customerEmail: user.email,
//                 referredAt: new Date(),
//                 hasConverted: true,
//                 convertedAt: new Date(),
//                 conversionPlan: plan.planType,
//                 commission: 10,
//               })

//               await referral.save()
//               console.log(
//                 '✅ Google OAuth: NEW REFERRAL CREATED - ID:',
//                 referral._id
//               )

//               // Update affiliate analytics
//               const totalClicks = await AffiliateClick.countDocuments({
//                 affiliateCode,
//               })
//               const totalConversions = await AffiliateReferral.countDocuments({
//                 affiliateCode,
//                 hasConverted: true,
//               })
//               const conversionRate =
//                 totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0

//               await Affiliate.findOneAndUpdate(
//                 { affiliateCode },
//                 {
//                   totalClicks,
//                   conversions: totalConversions,
//                   conversionRate: Math.round(conversionRate * 100) / 100,
//                   totalEarnings: totalConversions * 10,
//                   lastUpdated: new Date(),
//                 }
//               )

//               console.log(
//                 '✅ Google OAuth: Analytics updated for affiliate:',
//                 affiliateCode
//               )
//             }
//           }
//         } catch (affiliateError) {
//           console.error(
//             '❌ Google OAuth: Error creating affiliate referral:',
//             affiliateError
//           )
//         }
//       }

//       // Generate JWT token for the user
//       const token = jwt.sign(
//         { userId: user._id, email: user.email },
//         process.env.JWT_SECRET!,
//         { expiresIn: '7d' }
//       )

//       // Set HttpOnly cookie
//       res.cookie('token', token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === 'production',
//         sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//       })

//       // Redirect to dashboard
//       res.redirect(`${process.env.CLIENT_URL}/dashboard`)
//     } catch (error) {
//       console.error('💥 Google auth callback error:', error)
//       res.redirect(`${process.env.CLIENT_URL}/auth?error=auth_failed`)
//     }
//   }
// )

// router.post(
//   '/register',
//   async (req: express.Request, res: express.Response) => {
//     try {
//       const { name, email, password } = req.body

//       // Validation
//       if (!name || !email || !password) {
//         return res.status(400).json({
//           success: false,
//           error: 'All fields are required',
//         })
//       }

//       // Check if user already exists
//       const existingUser = await User.findOne({ email })
//       if (existingUser) {
//         return res.status(409).json({
//           success: false,
//           error: 'User already exists with this email',
//         })
//       }

//       // Hash password
//       const saltRounds = 12
//       const hashedPassword = await bcrypt.hash(password, saltRounds)

//       const otp = Math.floor(100000 + Math.random() * 900000).toString() // 6-digit
//       const otpExpires = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
//       // Create user
//       const user = new User({
//         name,
//         email,
//         password: hashedPassword,
//         otp,
//         otpExpires,
//       })

//       await user.save()

//       const transporter = nodemailer.createTransport({
//         service: 'gmail',
//         auth: {
//           user: process.env.SMTP_USER,
//           pass: process.env.SMTP_PASS,
//         },
//       })
//       await transporter.sendMail({
//         from: `"Your App" <${process.env.SMTP_USER}>`,
//         to: email,
//         subject: 'Verify your account',
//         text: `Your OTP code is ${otp}. It expires in 10 minutes.`,
//       })
//       res
//         .status(201)
//         .json({ success: true, message: 'OTP sent to email. Please verify.' })
//     } catch (error: any) {
//       console.error('Registration error:', error)

//       if (error.name === 'ValidationError') {
//         const errors = Object.values(error.errors).map(
//           (err: any) => err.message
//         )
//         return res.status(400).json({
//           success: false,
//           error: errors.join(', '),
//         })
//       }

//       res.status(500).json({
//         success: false,
//         error: 'Internal server error',
//       })
//     }
//   }
// )
// router.post(
//   '/register',
//   async (req: express.Request, res: express.Response) => {
//     try {
//       const { name, email, password, affiliateCode } = req.body

//       console.log('🟡 REGISTER REQUEST - Affiliate Code:', affiliateCode)

//       // Validation
//       if (!name || !email || !password) {
//         return res.status(400).json({
//           success: false,
//           error: 'All fields are required',
//         })
//       }

//       // Check if user already exists
//       const existingUser = await User.findOne({ email })
//       if (existingUser) {
//         return res.status(409).json({
//           success: false,
//           error: 'User already exists with this email',
//         })
//       }

//       // Hash password
//       const saltRounds = 12
//       const hashedPassword = await bcrypt.hash(password, saltRounds)

//       const otp = Math.floor(100000 + Math.random() * 900000).toString()
//       const otpExpires = new Date(Date.now() + 10 * 60 * 1000)

//       // Create user
//       const user = new User({
//         name,
//         email,
//         password: hashedPassword,
//         otp,
//         otpExpires,
//       })

//       await user.save()
//       console.log('✅ User created with ID:', user._id)

//       // CREATE AFFILIATE REFERRAL DIRECTLY INSIDE THE ROUTE
//       if (affiliateCode) {
//         console.log('🟡 Creating affiliate referral for code:', affiliateCode)
//         try {
//           const Affiliate = require('../models/Affiliate')

//           const AffiliateClick = require('../models/AffiliateClick')

//           // Verify affiliate exists
//           const affiliate = await Affiliate.findOne({ affiliateCode })
//           if (!affiliate) {
//             console.log('❌ Affiliate not found for code:', affiliateCode)
//             // Don't throw error, just log and continue
//           } else {
//             console.log('✅ Affiliate found:', affiliate.email)

//             // Check if referral already exists for this customer
//             const existingReferral = await AffiliateReferral.findOne({
//               customerId: user._id,
//             })
//             if (existingReferral) {
//               console.log('🔄 Referral already exists for customer:', email)
//             } else {
//               // Create referral record
//               const plan = await User.findOne({ email: user.email })
//               const referral = new AffiliateReferral({
//                 affiliateCode,
//                 customerId: user._id,
//                 customerEmail: email,
//                 referredAt: new Date(),
//                 hasConverted: true,
//                 convertedAt: new Date(),
//                 conversionPlan: plan.planType,
//                 commission: 10,
//               })

//               await referral.save()
//               console.log('✅ NEW REFERRAL CREATED - ID:', referral._id)

//               // Update affiliate analytics
//               const totalClicks = await AffiliateClick.countDocuments({
//                 affiliateCode,
//               })
//               const totalConversions = await AffiliateReferral.countDocuments({
//                 affiliateCode,
//                 hasConverted: true,
//               })
//               const conversionRate =
//                 totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0

//               await Affiliate.findOneAndUpdate(
//                 { affiliateCode },
//                 {
//                   totalClicks,
//                   conversions: totalConversions,
//                   conversionRate: Math.round(conversionRate * 100) / 100,
//                   totalEarnings: totalConversions * 10,
//                   lastUpdated: new Date(),
//                 }
//               )

//               console.log('✅ Analytics updated for affiliate:', affiliateCode)
//             }
//           }
//         } catch (affiliateError) {
//           console.error('❌ Error creating affiliate referral:', affiliateError)
//           // Don't fail registration if affiliate tracking fails
//         }
//       } else {
//         console.log('ℹ️ No affiliate code provided for registration')
//       }

//       // Send OTP email
//       const transporter = nodemailer.createTransport({
//         service: 'gmail',
//         auth: {
//           user: process.env.SMTP_USER,
//           pass: process.env.SMTP_PASS,
//         },
//       })

//       await transporter.sendMail({
//         from: `"Your App" <${process.env.SMTP_USER}>`,
//         to: email,
//         subject: 'Verify your account',
//         text: `Your OTP code is ${otp}. It expires in 10 minutes.`,
//       })

//       res.status(201).json({
//         success: true,
//         message: 'OTP sent to email. Please verify.',
//       })
//     } catch (error: any) {
//       console.error('Registration error:', error)

//       if (error.name === 'ValidationError') {
//         const errors = Object.values(error.errors).map(
//           (err: any) => err.message
//         )
//         return res.status(400).json({
//           success: false,
//           error: errors.join(', '),
//         })
//       }

//       res.status(500).json({
//         success: false,
//         error: 'Internal server error',
//       })
//     }
//   }
// )

router.post(
  '/register',
  async (req: express.Request, res: express.Response) => {
    try {
      const { name, email, password, affiliateCode } = req.body

      console.log('🟡 REGISTER REQUEST - Affiliate Code:', affiliateCode)

      // Validation
      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          error: 'All fields are required',
        })
      }

      // Check if user already exists
      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return res.status(409).json({
          success: false,
          error: 'User already exists with this email',
        })
      }

      // Hash password
      const saltRounds = 12
      const hashedPassword = await bcrypt.hash(password, saltRounds)

      const otp = Math.floor(100000 + Math.random() * 900000).toString()
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000)

      // Create user with free plan by default
      const user = new User({
        name,
        email,
        password: hashedPassword,
        otp,
        otpExpires,
        planType: 'free',
        billingCycle: 'monthly',
        subscriptionStatus: 'active',
        totalBooksGenerated: 0,
      })

      await user.save()
      console.log('✅ User created with ID:', user._id)

      // AFFILIATE REFERRAL WITH PLAN-BASED COMMISSION
      if (affiliateCode) {
        console.log('🟡 Creating affiliate referral for code:', affiliateCode)
        try {
          const Affiliate = require('../models/Affiliate')
          const AffiliateClick = require('../models/AffiliateClick')

          // Verify affiliate exists
          const affiliate = await Affiliate.findOne({ affiliateCode })
          if (!affiliate) {
            console.log('❌ Affiliate not found for code:', affiliateCode)
          } else {
            console.log('✅ Affiliate found:', affiliate.email)

            // Check if referral already exists
            const existingReferral = await AffiliateReferral.findOne({
              customerId: user._id,
            })
            if (existingReferral) {
              console.log('🔄 Referral already exists for customer:', email)
            } else {
              // Calculate commission based on user's plan
              const calculateCommission = (
                planType: string,
                billingCycle: string = 'monthly'
              ): number => {
                const planPrices = {
                  free: { monthly: 0, yearly: 0 },
                  pro: { monthly: 9.99, yearly: 99.99 },
                  premium: { monthly: 29.99, yearly: 299.99 },
                  elite: { monthly: 59.99, yearly: 599.99 },
                }

                const price =
                  planPrices[planType as keyof typeof planPrices]?.[
                    billingCycle as keyof typeof planPrices.free
                  ] || 0
                // 30% commission rate
                const commission = price * 0.3
                return Math.round(commission * 100) / 100 // Round to 2 decimal places
              }

              const commission = calculateCommission(
                user.planType,
                user.billingCycle
              )

              // Create referral record
              const referral = new AffiliateReferral({
                affiliateCode,
                customerId: user._id,
                customerEmail: email,
                referredAt: new Date(),
                hasConverted: true,
                convertedAt: new Date(),
                conversionPlan: user.planType,
                billingCycle: user.billingCycle,
                commission: commission,
                commissionRate: 30, // 30%
              })

              await referral.save()
              console.log(
                '✅ NEW REFERRAL CREATED - ID:',
                referral._id,
                'Commission:',
                commission
              )

              // Update affiliate analytics with actual commission sum
              const totalClicks = await AffiliateClick.countDocuments({
                affiliateCode,
              })
              const totalConversions = await AffiliateReferral.countDocuments({
                affiliateCode,
                hasConverted: true,
              })

              const totalEarningsResult = await AffiliateReferral.aggregate([
                { $match: { affiliateCode, hasConverted: true } },
                { $group: { _id: null, total: { $sum: '$commission' } } },
              ])
              const totalEarnings = totalEarningsResult[0]?.total || 0

              const conversionRate =
                totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0

              await Affiliate.findOneAndUpdate(
                { affiliateCode },
                {
                  totalClicks,
                  conversions: totalConversions,
                  conversionRate: Math.round(conversionRate * 100) / 100,
                  totalEarnings: totalEarnings,
                  lastUpdated: new Date(),
                }
              )

              console.log('✅ Analytics updated for affiliate:', affiliateCode)
            }
          }
        } catch (affiliateError) {
          console.error('❌ Error creating affiliate referral:', affiliateError)
        }
      }

      // Send OTP email
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: `"Your App" <${process.env.SMTP_USER}>`,
        to: email,
        subject: 'Verify your account',
        text: `Your OTP code is ${otp}. It expires in 10 minutes.`,
      })

      res.status(201).json({
        success: true,
        message: 'OTP sent to email. Please verify.',
      })
    } catch (error: any) {
      console.error('Registration error:', error)
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)

router.get(
  '/google/callback',
  passport.authenticate('google', {
    failureRedirect: `${process.env.CLIENT_URL}/auth?error=google_auth_failed`,
    session: false,
  }),
  async (req: express.Request, res: express.Response) => {
    try {
      if (!req.user) {
        return res.redirect(
          `${process.env.CLIENT_URL}/auth?error=google_auth_failed`
        )
      }

      const user = req.user as any

      // Extract referral code from state parameter
      const state = req.query.state as string
      const affiliateCode =
        state && state.startsWith('ref_') ? state.substring(4) : null

      // AFFILIATE REFERRAL FOR GOOGLE REGISTRATION
      if (affiliateCode) {
        console.log(
          '🟡 Google OAuth: Creating affiliate referral for code:',
          affiliateCode
        )
        try {
          const Affiliate = require('../models/Affiliate')
          const AffiliateClick = require('../models/AffiliateClick')

          // Verify affiliate exists
          const affiliate = await Affiliate.findOne({ affiliateCode })
          if (!affiliate) {
            console.log(
              '❌ Google OAuth: Affiliate not found for code:',
              affiliateCode
            )
          } else {
            console.log('✅ Google OAuth: Affiliate found:', affiliate.email)

            // Check if referral already exists
            const existingReferral = await AffiliateReferral.findOne({
              customerId: user._id,
            })
            if (existingReferral) {
              console.log(
                '🔄 Google OAuth: Referral already exists for customer:',
                user.email
              )
            } else {
              // Calculate commission based on user's plan
              const calculateCommission = (
                planType: string,
                billingCycle: string = 'monthly'
              ): number => {
                const planPrices = {
                  free: { monthly: 0, yearly: 0 },
                  pro: { monthly: 9.99, yearly: 99.99 },
                  premium: { monthly: 29.99, yearly: 299.99 },
                  elite: { monthly: 59.99, yearly: 599.99 },
                }

                const price =
                  planPrices[planType as keyof typeof planPrices]?.[
                    billingCycle as keyof typeof planPrices.free
                  ] || 0
                // 30% commission rate
                const commission = price * 0.3
                return Math.round(commission * 100) / 100
              }

              const commission = calculateCommission(
                user.planType,
                user.billingCycle
              )

              // Create referral record
              const referral = new AffiliateReferral({
                affiliateCode,
                customerId: user._id,
                customerEmail: user.email,
                referredAt: new Date(),
                hasConverted: true,
                convertedAt: new Date(),
                conversionPlan: user.planType,
                billingCycle: user.billingCycle,
                commission: commission,
                commissionRate: 30,
              })

              await referral.save()
              console.log(
                '✅ Google OAuth: NEW REFERRAL CREATED - ID:',
                referral._id,
                'Commission:',
                commission
              )

              // Update affiliate analytics
              const totalClicks = await AffiliateClick.countDocuments({
                affiliateCode,
              })
              const totalConversions = await AffiliateReferral.countDocuments({
                affiliateCode,
                hasConverted: true,
              })

              const totalEarningsResult = await AffiliateReferral.aggregate([
                { $match: { affiliateCode, hasConverted: true } },
                { $group: { _id: null, total: { $sum: '$commission' } } },
              ])
              const totalEarnings = totalEarningsResult[0]?.total || 0

              const conversionRate =
                totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0

              await Affiliate.findOneAndUpdate(
                { affiliateCode },
                {
                  totalClicks,
                  conversions: totalConversions,
                  conversionRate: Math.round(conversionRate * 100) / 100,
                  totalEarnings: totalEarnings,
                  lastUpdated: new Date(),
                }
              )

              console.log(
                '✅ Google OAuth: Analytics updated for affiliate:',
                affiliateCode
              )
            }
          }
        } catch (affiliateError) {
          console.error(
            '❌ Google OAuth: Error creating affiliate referral:',
            affiliateError
          )
        }
      }

      // Generate JWT token
      const token = jwt.sign(
        { userId: user._id, email: user.email },
        process.env.JWT_SECRET!,
        { expiresIn: '7d' }
      )

      // Set HttpOnly cookie
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })

      // Redirect to dashboard
      res.redirect(`${process.env.CLIENT_URL}/dashboard`)
    } catch (error) {
      console.error('💥 Google auth callback error:', error)
      res.redirect(`${process.env.CLIENT_URL}/auth?error=auth_failed`)
    }
  }
)

// Helper function to update affiliate analytics
const updateAffiliateAnalytics = async (
  affiliateCode: string,
  commission: number
) => {
  try {
    // Get total clicks for this affiliate
    const totalClicks = await AffiliateClick.countDocuments({ affiliateCode })

    // Get total conversions for this affiliate
    const totalConversions = await AffiliateReferral.countDocuments({
      affiliateCode,
      hasConverted: true,
    })

    // Calculate conversion rate
    const conversionRate =
      totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0

    // Update affiliate record with new analytics
    await Affiliate.findOneAndUpdate(
      { affiliateCode },
      {
        totalClicks,
        conversions: totalConversions,
        conversionRate: Math.round(conversionRate * 100) / 100, // Round to 2 decimal places
        totalEarnings: totalConversions * commission, // Adjust based on your commission structure
        lastUpdated: new Date(),
      }
    )
  } catch (error) {
    console.error('Update analytics error:', error)
    throw error
  }
}

router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body
    const user = await User.findOne({ email })

    if (!user)
      return res.status(400).json({ success: false, error: 'User not found' })
    if (user.isVerified)
      return res.json({ success: true, message: 'Already verified' })

    if (user.otp !== otp || user.otpExpires < new Date()) {
      return res
        .status(400)
        .json({ success: false, error: 'Invalid or expired OTP' })
    }

    user.isVerified = true
    user.otp = null
    user.otpExpires = null
    await user.save()

    res.json({ success: true, message: 'Account verified successfully' })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

// Login endpoint
router.post('/login', async (req: express.Request, res: express.Response) => {
  try {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required',
      })
    }

    // Find user
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      })
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      })
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    )

    // Set HttpOnly cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    })
  }
})

router.get('/me', authenticateToken, async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ authenticated: false })
    }

    // Use userId from JWT payload
    const user = await User.findById((req.user as any).userId).select(
      '-password'
    )

    if (!user) {
      return res.json({ authenticated: false })
    }

    res.json({
      authenticated: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        planType: user.planType,
        billingCycle: user.billingCycle,
        subscriptionStatus: user.subscriptionStatus,
        remainingPages: user.remainingPages,
      },
    })
  } catch (error) {
    console.error('💥 /me route error:', error)
    res.json({ authenticated: false })
  }
})

// Logout endpoint
router.post('/logout', (req, res) => {
  res.clearCookie('token')
  res.json({ success: true, message: 'Logged out successfully' })
})

router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ success: false, error: 'User not found' })
    }

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    user.resetOtp = otp
    user.resetOtpExpiry = Date.now() + 10 * 60 * 1000 // 10 min
    await user.save()
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS, // <-- Gmail App Password
      },
    })
    // Send email
    await transporter.sendMail({
      from: `"Your App" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Password Reset OTP',
      text: `Your OTP for password reset is ${otp}. It expires in 10 minutes.`,
    })

    res.json({ success: true, message: 'OTP sent to your email' })
  } catch (err) {
    console.error('Forgot password error:', err)
    res.status(500).json({ success: false, error: 'Server error' })
  }
})
router.post('/reset-password', async (req, res) => {
  try {
    const { email, otp, password } = req.body
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ success: false, error: 'User not found' })
    }

    // Check OTP validity
    if (
      !user.resetOtp ||
      user.resetOtp !== otp ||
      user.resetOtpExpiry < Date.now()
    ) {
      return res
        .status(400)
        .json({ success: false, error: 'Invalid or expired OTP' })
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10)
    user.password = hashedPassword

    // Clear OTP after use
    user.resetOtp = undefined
    user.resetOtpExpiry = undefined
    await user.save()

    res.json({ success: true, message: 'Password reset successful' })
  } catch (err) {
    console.error('Reset password error:', err)
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

const generateAffiliateCode = (email: string): string => {
  // const base = email
  //   .split('@')[0]
  //   .replace(/[^a-zA-Z0-9]/g, '')
  //   .toUpperCase()
  const base = (email.split('@')[0] || 'AFF')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0')
  return `${base}${random}`
}

// Generate OTP
const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

router.post(
  '/affiliate-register',
  async (req: express.Request, res: express.Response) => {
    try {
      const { name, email, password, website } = req.body

      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          error: 'Name, email, and password are required',
        })
      }

      const existingAffiliate = await Affiliate.findOne({ email })
      if (existingAffiliate) {
        return res.status(409).json({
          success: false,
          error: 'Affiliate already exists with this email',
        })
      }

      const saltRounds = 12
      const hashedPassword = await bcrypt.hash(password, saltRounds)

      const otp = Math.floor(100000 + Math.random() * 900000).toString() // 6-digit OTP
      const affiliateCode = generateAffiliateCode(email)

      const affiliate = new Affiliate({
        name,
        email,
        password: hashedPassword,
        website: website || '',
        verificationOtp: otp,
        otpExpires: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
        isVerified: false,
        affiliateCode,
      })

      await affiliate.save()

      // Send OTP email using the same approach as your working register page
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: `"FitBook Pro" <${process.env.SMTP_USER}>`,
        to: email,
        subject: 'Verify Your FitBook Pro Affiliate Account',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white; }
              .content { background: #f9f9f9; padding: 30px; }
              .otp-code { font-size: 32px; font-weight: bold; text-align: center; color: #667eea; margin: 20px 0; }
              .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>FitBook Pro</h1>
                <h2>Affiliate Email Verification</h2>
              </div>
              <div class="content">
                <h3>Hello ${name},</h3>
                <p>Thank you for registering as a FitBook Pro affiliate! To complete your registration, please use the following One-Time Password (OTP) to verify your email address:</p>

                <div class="otp-code">${otp}</div>

                <p>This OTP will expire in 10 minutes for security reasons.</p>

                <p>If you didn't request this verification, please ignore this email.</p>

                <p>Best regards,<br>The FitBook Pro Team</p>
              </div>
              <div class="footer">
                <p>&copy; ${new Date().getFullYear()} FitBook Pro. All rights reserved.</p>
              </div>
            </div>
          </body>
          </html>
        `,
        // Also include plain text version as fallback
        text: `Your FitBook Pro affiliate verification OTP is ${otp}. It expires in 10 minutes.`,
      })

      res.status(201).json({
        success: true,
        message:
          'Registration successful! Please check your email for OTP verification.',
        affiliate: {
          id: affiliate._id,
          name: affiliate.name,
          email: affiliate.email,
        },
      })
    } catch (error: any) {
      if (error.name === 'ValidationError') {
        const errors = Object.values(error.errors).map(
          (err: any) => err.message
        )
        return res.status(400).json({
          success: false,
          error: errors.join(', '),
        })
      }

      if (error.code === 11000) {
        return res.status(409).json({
          success: false,
          error: 'Email or affiliate code already exists',
        })
      }

      // Log the actual error for debugging
      console.error('Affiliate registration error:', error.message)

      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)

// Verify OTP endpoint

router.post(
  '/verify-affiliate-otp',
  async (req: express.Request, res: express.Response) => {
    try {
      const { email, otp } = req.body

      if (!email || !otp) {
        return res.status(400).json({
          success: false,
          error: 'Email and OTP are required',
        })
      }

      const affiliate = await Affiliate.findOne({
        email,
        verificationOtp: otp,
        otpExpires: { $gt: new Date() },
      })

      if (!affiliate) {
        return res.status(400).json({
          success: false,
          error: 'Invalid or expired OTP',
        })
      }

      // Update affiliate to verified
      affiliate.isVerified = true
      affiliate.verificationOtp = undefined
      affiliate.otpExpires = undefined
      await affiliate.save()

      // Send welcome email using direct nodemailer
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: `"FitBook Pro" <${process.env.SMTP_USER}>`,
        to: email,
        subject: 'Welcome to FitBook Pro Affiliate Program!',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white; }
              .content { background: #f9f9f9; padding: 30px; }
              .affiliate-code { background: #667eea; color: white; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; margin: 20px 0; border-radius: 5px; }
              .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Welcome to FitBook Pro!</h1>
                <h2>Affiliate Program</h2>
              </div>
              <div class="content">
                <h3>Congratulations ${affiliate.name}!</h3>
                <p>Your email has been successfully verified and you are now part of the FitBook Pro Affiliate Program!</p>
                
                <p>Your unique affiliate code is:</p>
                <div class="affiliate-code">${affiliate.affiliateCode}</div>
                
                <p>You can now start sharing your affiliate link and earning commissions.</p>
                
                <p><strong>Next Steps:</strong></p>
                <ul>
                  <li>Login to your affiliate dashboard</li>
                  <li>Get your unique affiliate links</li>
                  <li>Start sharing with your audience</li>
                  <li>Track your earnings in real-time</li>
                </ul>
                
                <p>If you have any questions, please don't hesitate to contact our support team.</p>
                
                <p>Best regards,<br>The FitBook Pro Team</p>
              </div>
              <div class="footer">
                <p>&copy; ${new Date().getFullYear()} FitBook Pro. All rights reserved.</p>
              </div>
            </div>
          </body>
          </html>
        `,
        text: `Congratulations ${affiliate.name}! Your email has been verified and you are now part of the FitBook Pro Affiliate Program. Your affiliate code is: ${affiliate.affiliateCode}. Login to your dashboard to get started.`,
      })

      res.json({
        success: true,
        message: 'Email verified successfully!',
      })
    } catch (error: any) {
      console.error('OTP verification error:', error.message)
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)

router.post(
  '/resend-affiliate-otp',
  async (req: express.Request, res: express.Response) => {
    try {
      const { email } = req.body

      if (!email) {
        return res.status(400).json({
          success: false,
          error: 'Email is required',
        })
      }

      const affiliate = await Affiliate.findOne({ email, isVerified: false })

      if (!affiliate) {
        return res.status(404).json({
          success: false,
          error: 'Affiliate not found or already verified',
        })
      }

      // Generate new OTP (using your existing generateOTP function)
      const otp = generateOTP()
      affiliate.verificationOtp = otp
      affiliate.otpExpires = new Date(Date.now() + 10 * 60 * 1000)
      await affiliate.save()

      // Send new OTP email using direct nodemailer
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: `"FitBook Pro" <${process.env.SMTP_USER}>`,
        to: email,
        subject: 'New OTP - FitBook Pro Affiliate Verification',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white; }
              .content { background: #f9f9f9; padding: 30px; }
              .otp-code { font-size: 32px; font-weight: bold; text-align: center; color: #667eea; margin: 20px 0; }
              .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>FitBook Pro</h1>
                <h2>New Verification Code</h2>
              </div>
              <div class="content">
                <h3>Hello ${affiliate.name},</h3>
                <p>Here is your new verification code for FitBook Pro Affiliate Program:</p>
                
                <div class="otp-code">${otp}</div>
                
                <p>This OTP will expire in 10 minutes for security reasons.</p>
                
                <p>If you didn't request this verification, please ignore this email.</p>
                
                <p>Best regards,<br>The FitBook Pro Team</p>
              </div>
              <div class="footer">
                <p>&copy; ${new Date().getFullYear()} FitBook Pro. All rights reserved.</p>
              </div>
            </div>
          </body>
          </html>
        `,
        text: `Your new FitBook Pro affiliate verification OTP is ${otp}. It expires in 10 minutes.`,
      })

      res.json({
        success: true,
        message: 'OTP resent successfully!',
      })
    } catch (error: any) {
      console.error('Resend OTP error:', error.message)
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)
// Affiliate login endpoint
// router.post(
//   '/affiliate-login',
//   async (req: express.Request, res: express.Response) => {
//     try {
//       const { email, password } = req.body

//       if (!email || !password) {
//         return res.status(400).json({
//           success: false,
//           error: 'Email and password are required',
//         })
//       }

//       const affiliate = await Affiliate.findOne({ email })
//       if (!affiliate) {
//         return res.status(401).json({
//           success: false,
//           error: 'Invalid credentials',
//         })
//       }

//       if (!affiliate.isVerified) {
//         return res.status(401).json({
//           success: false,
//           error: 'Please verify your email before logging in',
//         })
//       }
//       const saltRounds = 12
//       const hashedPassword = await bcrypt.hash(password, saltRounds)
//       const isPasswordValid = await bcrypt.compare(
//         hashedPassword,
//         affiliate.password
//       )
//       if (!isPasswordValid) {
//         return res.status(401).json({
//           success: false,
//           error: 'Invalid credentials',
//         })
//       }

//       const token = jwt.sign(
//         {
//           affiliateId: affiliate._id.toString(),
//           email: affiliate.email,
//         },
//         process.env.JWT_SECRET,
//         { expiresIn: '7d' }
//       )

//       res.cookie('affiliate_token', token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === 'production',
//         sameSite: 'none',
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//       })

//       res.json({
//         success: true,
//         affiliate: {
//           id: affiliate._id,
//           name: affiliate.name,
//           email: affiliate.email,
//           affiliateCode: affiliate.affiliateCode,
//           website: affiliate.website,
//         },
//       })
//     } catch (error) {
//       res.status(500).json({
//         success: false,
//         error: 'Internal server error',
//       })
//     }
//   }
// )

router.post(
  '/affiliate-login',
  async (req: express.Request, res: express.Response) => {
    try {
      const { email, password } = req.body

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          error: 'Email and password are required',
        })
      }

      const affiliate = await Affiliate.findOne({ email })
      if (!affiliate) {
        return res.status(401).json({
          success: false,
          error: 'Invalid credentials',
        })
      }

      if (!affiliate.isVerified) {
        return res.status(401).json({
          success: false,
          error: 'Please verify your email before logging in',
        })
      }

      // FIX: Compare directly with the stored hashed password
      const isPasswordValid = await bcrypt.compare(password, affiliate.password)
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          error: 'Invalid credentials',
        })
      }

      const token = jwt.sign(
        {
          affiliateId: affiliate._id.toString(),
          email: affiliate.email,
        },
        process.env.JWT_SECRET!,
        { expiresIn: '7d' }
      )

      res.cookie('affiliate_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })

      res.json({
        success: true,
        affiliate: {
          id: affiliate._id,
          name: affiliate.name,
          email: affiliate.email,
          affiliateCode: affiliate.affiliateCode,
          website: affiliate.website,
        },
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)

// Generate reset token
const generateResetToken = (): string => {
  return crypto.randomBytes(32).toString('hex')
}

// Forgot password endpoint (sends OTP)
router.post(
  '/affiliate-forgot-password',
  async (req: express.Request, res: express.Response) => {
    try {
      const { email } = req.body

      if (!email) {
        return res.status(400).json({
          success: false,
          error: 'Email is required',
        })
      }

      const affiliate = await Affiliate.findOne({ email, isVerified: true })

      // Always return success to prevent email enumeration
      if (!affiliate) {
        return res.json({
          success: true,
          message: 'If an account with that email exists, OTP has been sent.',
        })
      }

      // Generate OTP and expiry (10 minutes)
      const otp = generateOTP()
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000)

      affiliate.resetOtp = otp
      affiliate.resetOtpExpires = otpExpires
      await affiliate.save()

      // Send OTP email
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: `"FitBook Pro" <${process.env.SMTP_USER}>`,
        to: email,
        subject: 'Password Reset OTP - FitBook Pro Affiliate',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white; }
            .content { background: #f9f9f9; padding: 30px; }
            .otp-code { font-size: 32px; font-weight: bold; text-align: center; color: #667eea; margin: 20px 0; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>FitBook Pro</h1>
              <h2>Password Reset OTP</h2>
            </div>
            <div class="content">
              <h3>Hello ${affiliate.name},</h3>
              <p>You requested to reset your password for your FitBook Pro affiliate account.</p>
              
              <p>Use the following OTP to reset your password:</p>
              
              <div class="otp-code">${otp}</div>
              
              <p>This OTP will expire in 10 minutes for security reasons.</p>
              
              <p>If you didn't request this reset, please ignore this email. Your password will remain unchanged.</p>
              
              <p>Best regards,<br>The FitBook Pro Team</p>
            </div>
            <div class="footer">
              <p>&copy; ${new Date().getFullYear()} FitBook Pro. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
        text: `Your FitBook Pro password reset OTP is: ${otp}\nThis OTP expires in 10 minutes.`,
      })

      res.json({
        success: true,
        message: 'If an account with that email exists, OTP has been sent.',
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)

// Reset password endpoint (verifies OTP)
router.post(
  '/affiliate-reset-password',
  async (req: express.Request, res: express.Response) => {
    try {
      const { email, otp, password } = req.body

      if (!email || !otp || !password) {
        return res.status(400).json({
          success: false,
          error: 'Email, OTP, and password are required',
        })
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          error: 'Password must be at least 6 characters long',
        })
      }

      const affiliate = await Affiliate.findOne({
        email,
        resetOtp: otp,
        resetOtpExpires: { $gt: new Date() },
      })

      if (!affiliate) {
        return res.status(400).json({
          success: false,
          error: 'Invalid OTP or OTP has expired',
        })
      }

      // Hash new password
      const saltRounds = 12
      const hashedPassword = await bcrypt.hash(password, saltRounds)

      // Update password and clear reset OTP
      affiliate.password = hashedPassword
      affiliate.resetOtp = undefined
      affiliate.resetOtpExpires = undefined
      await affiliate.save()

      res.json({
        success: true,
        message: 'Password reset successfully!',
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)
// Add this route for testing cookies
router.get('/debug-cookies', (req, res) => {
  console.log('🍪 Debug cookies - All cookies:', req.cookies)
  console.log('🍪 Debug cookies - Token cookie:', req.cookies?.token)
  res.json({
    cookies: req.cookies,
    headers: req.headers.cookie,
    token: req.cookies?.token,
  })
})
module.exports = router
