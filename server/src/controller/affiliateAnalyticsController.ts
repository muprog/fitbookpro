// import express = require('express')
// const AffiliateReferral = require('../models/AffiliateReferal')
// const AffiliateClick = require('../models/AffiliateClick')
// const Affiliate = require('../models/Affiliate')
// const User = require('../models/User')

// // Plan hierarchy for comparison
// const PLAN_HIERARCHY = {
//   free: 0,
//   pro: 1,
//   premium: 2,
//   elite: 3,
// }

// const getAffiliateAnalytics = async (
//   req: express.Request,
//   res: express.Response
// ) => {
//   try {
//     // Get affiliate code from authenticated affiliate
//     const affiliateId = req.affiliate?.affiliateId
//     const affiliate = await Affiliate.findById(affiliateId).select(
//       'affiliateCode'
//     )

//     if (!affiliate) {
//       return res.status(404).json({
//         success: false,
//         error: 'Affiliate not found',
//       })
//     }

//     const affiliateCode = affiliate.affiliateCode
//     const thirtyDaysAgo = new Date()
//     thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

//     // First, check and update any referrals where user has upgraded their plan
//     await updateReferralPlansAndCommissions(affiliateCode)

//     // Then get all analytics data in parallel
//     const [
//       totalReferrals,
//       conversions,
//       recentConversions,
//       totalClicks,
//       allTimeEarnings,
//     ] = await Promise.all([
//       // Total referrals (last 30 days)
//       AffiliateReferral.countDocuments({
//         affiliateCode,
//         referredAt: { $gte: thirtyDaysAgo },
//       }),

//       // Conversion stats (last 30 days)
//       AffiliateReferral.aggregate([
//         {
//           $match: {
//             affiliateCode,
//             hasConverted: true,
//             convertedAt: { $gte: thirtyDaysAgo },
//           },
//         },
//         {
//           $group: {
//             _id: null,
//             count: { $sum: 1 },
//             totalEarnings: { $sum: '$commission' },
//             avgCommission: { $avg: '$commission' },
//           },
//         },
//       ]),

//       // Recent conversions (all time, last 10)
//       AffiliateReferral.find({
//         affiliateCode,
//         hasConverted: true,
//       })
//         .sort({ convertedAt: -1 })
//         .limit(10)
//         .select(
//           'customerId customerEmail conversionPlan commission convertedAt billingCycle'
//         ),

//       // Total clicks (last 30 days)
//       AffiliateClick.countDocuments({
//         affiliateCode,
//         createdAt: { $gte: thirtyDaysAgo },
//       }),

//       // All-time earnings
//       AffiliateReferral.aggregate([
//         {
//           $match: {
//             affiliateCode,
//             hasConverted: true,
//           },
//         },
//         {
//           $group: {
//             _id: null,
//             totalEarnings: { $sum: '$commission' },
//           },
//         },
//       ]),
//     ])

//     const conversionData = conversions[0] || {
//       count: 0,
//       totalEarnings: 0,
//       avgCommission: 0,
//     }
//     const allTimeEarningsData = allTimeEarnings[0] || { totalEarnings: 0 }

//     const conversionRate =
//       totalReferrals > 0 ? (conversionData.count / totalReferrals) * 100 : 0

//     const analytics = {
//       totalReferrals,
//       conversions: conversionData.count,
//       conversionRate: Math.round(conversionRate * 10) / 10,
//       totalEarnings: conversionData.totalEarnings, // Last 30 days earnings
//       allTimeEarnings: allTimeEarningsData.totalEarnings, // All time earnings
//       averageCommission: Math.round(conversionData.avgCommission * 100) / 100,
//       totalClicks,
//       activeReferrals: totalReferrals - conversionData.count,
//       recentConversions: recentConversions.map((conv: any) => ({
//         customerId: conv.customerId,
//         customerEmail: conv.customerEmail,
//         plan: conv.conversionPlan,
//         commission: conv.commission,
//         convertedAt: conv.convertedAt,
//         billingCycle: conv.billingCycle,
//       })),
//     }

//     res.json({
//       success: true,
//       analytics,
//     })
//   } catch (error) {
//     console.error('Error fetching affiliate analytics:', error)
//     res.status(500).json({
//       success: false,
//       error: 'Failed to fetch analytics data',
//     })
//   }
// }

// // Function to update referral plans and commissions based on user's current plan
// const updateReferralPlansAndCommissions = async (affiliateCode: string) => {
//   try {
//     // Get all conversions for this affiliate
//     const referrals = await AffiliateReferral.find({
//       affiliateCode,
//       hasConverted: true,
//     }).select('customerId conversionPlan commission billingCycle')

//     const updatePromises = referrals.map(async (referral: any) => {
//       // Get current user data
//       const user = await User.findById(referral.customerId).select(
//         'planType billingCycle'
//       )

//       if (!user) {
//         console.log(`User not found for customerId: ${referral.customerId}`)
//         return
//       }

//       const currentUserPlan = user.planType
//       const currentUserBillingCycle = user.billingCycle
//       const referralPlan = referral.conversionPlan

//       // Check if user has upgraded their plan
//       const currentPlanLevel =
//         PLAN_HIERARCHY[currentUserPlan as keyof typeof PLAN_HIERARCHY] || 0
//       const referralPlanLevel =
//         PLAN_HIERARCHY[referralPlan as keyof typeof PLAN_HIERARCHY] || 0

//       if (currentPlanLevel > referralPlanLevel) {
//         console.log(
//           `🔄 Plan upgrade detected for user ${referral.customerId}: ${referralPlan} -> ${currentUserPlan}`
//         )

//         // Recalculate commission based on new plan
//         const newCommission = calculateCommission(
//           currentUserPlan,
//           currentUserBillingCycle
//         )

//         // Update the referral with new plan and commission
//         await AffiliateReferral.findByIdAndUpdate(referral._id, {
//           conversionPlan: currentUserPlan,
//           billingCycle: currentUserBillingCycle,
//           commission: newCommission,
//           planUpgradedAt: new Date(),
//         })

//         console.log(
//           `✅ Updated referral ${referral._id}: New commission $${newCommission} for ${currentUserPlan} plan`
//         )
//       }
//     })

//     await Promise.all(updatePromises)
//   } catch (error) {
//     console.error('Error updating referral plans and commissions:', error)
//   }
// }

// // Commission calculation function (same as in registration)
// const calculateCommission = (
//   planType: string,
//   billingCycle: string = 'monthly'
// ): number => {
//   const planPrices = {
//     free: { monthly: 0, yearly: 0 },
//     pro: { monthly: 9.99, yearly: 99.99 },
//     premium: { monthly: 29.99, yearly: 299.99 },
//     elite: { monthly: 59.99, yearly: 599.99 },
//   }

//   const price =
//     planPrices[planType as keyof typeof planPrices]?.[
//       billingCycle as keyof typeof planPrices.free
//     ] || 0
//   // 30% commission rate
//   const commission = price * 0.3
//   return Math.round(commission * 100) / 100 // Round to 2 decimal places
// }

// module.exports = getAffiliateAnalytics

// controllers/affiliateAnalyticsController.ts
import express = require('express')
const AffiliateReferral = require('../models/AffiliateReferal')
const AffiliateClick = require('../models/AffiliateClick')
const Affiliate = require('../models/Affiliate')
const User = require('../models/User')

const getAffiliateAnalytics = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    // Get affiliate code from authenticated affiliate
    const affiliateId = req.affiliate?.affiliateId
    const affiliate = await Affiliate.findById(affiliateId).select(
      'affiliateCode'
    )

    if (!affiliate) {
      return res.status(404).json({
        success: false,
        error: 'Affiliate not found',
      })
    }

    const affiliateCode = affiliate.affiliateCode
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    // First, check and update any referrals where user has higher commission potential
    await updateReferralCommissions(affiliateCode)

    // Then get all analytics data in parallel
    const [
      totalReferrals,
      conversions,
      recentConversions,
      totalClicks,
      allTimeEarnings,
    ] = await Promise.all([
      // Total referrals (last 30 days)
      AffiliateReferral.countDocuments({
        affiliateCode,
        referredAt: { $gte: thirtyDaysAgo },
      }),

      // Conversion stats (last 30 days)
      AffiliateReferral.aggregate([
        {
          $match: {
            affiliateCode,
            hasConverted: true,
            convertedAt: { $gte: thirtyDaysAgo },
          },
        },
        {
          $group: {
            _id: null,
            count: { $sum: 1 },
            totalEarnings: { $sum: '$commission' },
            avgCommission: { $avg: '$commission' },
          },
        },
      ]),

      // Recent conversions (all time, last 10)
      AffiliateReferral.find({
        affiliateCode,
        hasConverted: true,
      })
        .sort({ convertedAt: -1 })
        .limit(10)
        .select(
          'customerId customerEmail conversionPlan commission convertedAt billingCycle'
        ),

      // Total clicks (last 30 days)
      AffiliateClick.countDocuments({
        affiliateCode,
        createdAt: { $gte: thirtyDaysAgo },
      }),

      // All-time earnings
      AffiliateReferral.aggregate([
        {
          $match: {
            affiliateCode,
            hasConverted: true,
          },
        },
        {
          $group: {
            _id: null,
            totalEarnings: { $sum: '$commission' },
          },
        },
      ]),
    ])

    const conversionData = conversions[0] || {
      count: 0,
      totalEarnings: 0,
      avgCommission: 0,
    }
    const allTimeEarningsData = allTimeEarnings[0] || { totalEarnings: 0 }

    const conversionRate =
      totalReferrals > 0 ? (conversionData.count / totalReferrals) * 100 : 0

    const analytics = {
      totalReferrals,
      conversions: conversionData.count,
      conversionRate: Math.round(conversionRate * 10) / 10,
      totalEarnings: conversionData.totalEarnings, // Last 30 days earnings
      allTimeEarnings: allTimeEarningsData.totalEarnings, // All time earnings
      averageCommission: Math.round(conversionData.avgCommission * 100) / 100,
      totalClicks,
      activeReferrals: totalReferrals - conversionData.count,
      recentConversions: recentConversions.map((conv: any) => ({
        customerId: conv.customerId,
        customerEmail: conv.customerEmail,
        plan: conv.conversionPlan,
        commission: conv.commission,
        convertedAt: conv.convertedAt,
        billingCycle: conv.billingCycle,
      })),
    }

    res.json({
      success: true,
      analytics,
    })
  } catch (error) {
    console.error('Error fetching affiliate analytics:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch analytics data',
    })
  }
}

// Function to update referral commissions based on user's current plan and billing cycle
const updateReferralCommissions = async (affiliateCode: string) => {
  try {
    // Get all conversions for this affiliate
    const referrals = await AffiliateReferral.find({
      affiliateCode,
      hasConverted: true,
    }).select('customerId conversionPlan commission billingCycle')

    const updatePromises = referrals.map(async (referral: any) => {
      // Get current user data
      const user = await User.findById(referral.customerId).select(
        'planType billingCycle'
      )

      if (!user) {
        console.log(`User not found for customerId: ${referral.customerId}`)
        return
      }

      const currentUserPlan = user.planType
      const currentUserBillingCycle = user.billingCycle
      const currentCommission = calculateCommission(
        currentUserPlan,
        currentUserBillingCycle
      )
      const existingCommission = referral.commission

      // Compare commission amounts - only update if new commission is higher
      if (currentCommission > existingCommission) {
        console.log(
          `🔄 Higher commission detected for user ${referral.customerId}: $${existingCommission} -> $${currentCommission}`
        )
        console.log(
          `   Plan: ${referral.conversionPlan} ${referral.billingCycle} -> ${currentUserPlan} ${currentUserBillingCycle}`
        )

        // Update the referral with new plan, billing cycle, and commission
        await AffiliateReferral.findByIdAndUpdate(referral._id, {
          conversionPlan: currentUserPlan,
          billingCycle: currentUserBillingCycle,
          commission: currentCommission,
          planUpgradedAt: new Date(),
        })

        console.log(
          `✅ Updated referral ${referral._id}: New commission $${currentCommission}`
        )
      } else if (currentCommission < existingCommission) {
        console.log(
          `ℹ️  Keeping higher existing commission for user ${referral.customerId}: $${existingCommission} (current would be $${currentCommission})`
        )
      }
      // If commissions are equal, no update needed
    })

    await Promise.all(updatePromises)
  } catch (error) {
    console.error('Error updating referral commissions:', error)
  }
}

// Commission calculation function (same as in registration)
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

module.exports = getAffiliateAnalytics
