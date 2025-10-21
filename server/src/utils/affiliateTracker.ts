// utils/affiliateTracker.ts
const AffiliateClick = require('../models/AffiliateClick')
const AffiliateReferral = require('../models/AffiliateReferal')

// Track when someone clicks an affiliate link
const trackAffiliateClick = async (affiliateCode: string, clickData: any) => {
  try {
    const click = new AffiliateClick({
      affiliateCode,
      ipAddress: clickData.ipAddress,
      userAgent: clickData.userAgent,
      referrer: clickData.referrer,
    })
    await click.save()
    return click
  } catch (error) {
    console.error('Error tracking affiliate click:', error)
    return null
  }
}

// Track when someone signs up via affiliate link
const trackAffiliateReferral = async (
  affiliateCode: string,
  customerId: string,
  customerEmail?: string
) => {
  try {
    const referral = new AffiliateReferral({
      affiliateCode,
      customerId,
      customerEmail,
    })
    await referral.save()
    return referral
  } catch (error) {
    console.error('Error tracking affiliate referral:', error)
    return null
  }
}

// Track conversion when referred customer purchases
const trackAffiliateConversion = async (customerId: string, plan: string) => {
  try {
    // Use Record type for flexible string indexing
    const commissionRates: Record<string, number> = {
      pro: 20,
      premium: 40,
      elite: 80,
    }

    const referral = await AffiliateReferral.findOne({ customerId })
    if (!referral) return null

    referral.hasConverted = true
    referral.convertedAt = new Date()
    referral.conversionPlan = plan
    referral.commission = commissionRates[plan] || 0

    await referral.save()
    return referral
  } catch (error) {
    console.error('Error tracking affiliate conversion:', error)
    return null
  }
}
module.exports = {
  trackAffiliateClick,
  trackAffiliateReferral,
  trackAffiliateConversion,
}
