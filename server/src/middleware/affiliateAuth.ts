// middleware/affiliateAuth.ts
import express = require('express')
const Affiliate = require('../models/Affiliate')
const jwt = require('jsonwebtoken')
const authenticateAffiliate = async (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  const token = req.cookies?.affiliate_token
  console.log(
    '🔐 Affiliate Auth middleware - Cookie token:',
    token ? 'Present' : 'Missing'
  )
  console.log('🔐 Affiliate Auth middleware - All cookies:', req.cookies)

  if (!token) {
    console.log('❌ Affiliate Auth middleware - No affiliate token found')
    return res.status(401).json({
      success: false,
      error: 'Affiliate authentication required',
    })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    console.log(
      '✅ Affiliate Auth middleware - Token valid, affiliate:',
      decoded
    )

    // Verify the affiliate exists in the database
    const affiliate = await Affiliate.findById(decoded.affiliateId).select(
      '-password'
    )
    if (!affiliate) {
      console.log(
        '❌ Affiliate Auth middleware - Affiliate not found in database'
      )
      return res.status(401).json({
        success: false,
        error: 'Affiliate not found',
      })
    }

    // Check if affiliate is verified
    if (!affiliate.isVerified) {
      console.log('❌ Affiliate Auth middleware - Affiliate not verified')
      return res.status(401).json({
        success: false,
        error: 'Please verify your email before accessing the dashboard',
      })
    }

    req.affiliate = {
      ...decoded,
      affiliateData: {
        _id: affiliate._id,
        name: affiliate.name,
        email: affiliate.email,
        affiliateCode: affiliate.affiliateCode,
        website: affiliate.website,
        isVerified: affiliate.isVerified,
      },
    }
    next()
  } catch (error) {
    console.error('❌ Affiliate Auth middleware - Token invalid:', error)
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired affiliate token',
    })
  }
}

module.exports = authenticateAffiliate
