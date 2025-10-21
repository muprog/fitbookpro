// // config/plans.js
// const plans = {
//   free: {
//     name: 'Free',
//     maxPages: 50,
//     maxChapters: 2,
//     price: 0,
//     features: [
//       'Generate 50-page eBook',
//       'Basic Book Cover',
//       'PDF Download',
//       'Table of Contents',
//     ],
//     limitations: {
//       canGenerateCover: false,
//       canExportEPUB: false,
//       prioritySupport: false,
//       maxBooksPerMonth: 3,
//     },
//   },
//   pro: {
//     monthly: {
//       price: 9.99,
//       name: 'Pro Monthly',
//       maxPages: 200,
//       maxChapters: 25,
//       features: [
//         'Generate 200-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//     },
//     yearly: {
//       price: 99.99,
//       name: 'Pro Yearly',
//       maxPages: 200,
//       maxChapters: 25,
//       features: [
//         'Generate 200-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//     },
//   },
//   premium: {
//     monthly: {
//       price: 29.99,
//       name: 'Premium Monthly',
//       maxPages: 500,
//       maxChapters: 62,
//       features: [
//         'Generate 500-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//     },
//     yearly: {
//       price: 299.99,
//       name: 'Premium Yearly',
//       maxPages: 500,
//       maxChapters: 62,
//       features: [
//         'Generate 500-page eBook',
//         'HD Book Cover',
//         'WYSIWYG Editor',
//         'PDF Download',
//         'Table of Contents',
//       ],
//     },
//   },
//   elite: {
//     monthly: {
//       price: 59.99,
//       name: 'Elite Monthly',
//       maxPages: 1000,
//       maxChapters: 125,
//       features: [
//         'Generate 1000-page eBook',
//         'Ultra HD Book Cover',
//         'Advanced WYSIWYG Editor',
//         'PDF & EPUB Export',
//         'Priority Support',
//       ],
//     },
//     yearly: {
//       price: 599.99,
//       name: 'Elite Yearly',
//       maxPages: 1000,
//       maxChapters: 125,
//       features: [
//         'Generate 1000-page eBook',
//         'Ultra HD Book Cover',
//         'Advanced WYSIWYG Editor',
//         'PDF & EPUB Export',
//         'Priority Support',
//       ],
//     },
//   },
// }

// const getUserPlanLimits = (user: any) => {
//   if (!user || user.planType === 'free') {
//     return {
//       ...plans.free,
//       billingCycle: 'free',
//       isFree: true,
//     }
//   }

//   const plan = plans[user.planType]
//   if (!plan) {
//     return {
//       ...plans.free,
//       billingCycle: 'free',
//       isFree: true,
//     }
//   }

//   const billingCycle = user.billingCycle || 'monthly'
//   const planDetails = plan[billingCycle] || plan.monthly

//   return {
//     ...planDetails,
//     billingCycle: billingCycle,
//     isFree: false,
//     subscriptionStatus: user.subscriptionStatus || 'active',
//   }
// }

// const canCreateMoreBooks = (user: any) => {
//   const planLimits = getUserPlanLimits(user)

//   if (planLimits.isFree) {
//     const currentMonth = new Date().getMonth()
//     const currentYear = new Date().getFullYear()
//     const lastBookMonth = user.lastBookGeneratedAt
//       ? new Date(user.lastBookGeneratedAt).getMonth()
//       : -1
//     const lastBookYear = user.lastBookGeneratedAt
//       ? new Date(user.lastBookGeneratedAt).getFullYear()
//       : -1

//     if (currentMonth === lastBookMonth && currentYear === lastBookYear) {
//       return (
//         user.totalBooksGenerated <
//         (planLimits.limitations?.maxBooksPerMonth || 3)
//       )
//     }
//     return true
//   }

//   return true
// }

// module.exports = {
//   plans,
//   getUserPlanLimits,
//   canCreateMoreBooks,
// }

// config/plans.js

// config/plans.ts

// Define interfaces for type safety
interface PlanFeature {
  maxPages: number
  maxChapters: number
  price: number
  name: string
  features: string[]
  limitations?: {
    canGenerateCover: boolean
    canExportEPUB: boolean
    prioritySupport: boolean
    maxBooksPerMonth: number
  }
}

interface PlanDetails {
  monthly: PlanFeature
  yearly: PlanFeature
}

interface PlansConfig {
  free: PlanFeature
  pro: PlanDetails
  premium: PlanDetails
  elite: PlanDetails
}

interface User {
  planType: 'free' | 'pro' | 'premium' | 'elite'
  billingCycle?: 'monthly' | 'yearly'
  subscriptionStatus?: string
  totalBooksGenerated: number
  lastBookGeneratedAt?: Date
}

const plans: PlansConfig = {
  free: {
    name: 'Free',
    maxPages: 50,
    maxChapters: 2,
    price: 0,
    features: [
      'Generate 50-page eBook',
      'Basic Book Cover',
      'PDF Download',
      'Table of Contents',
    ],
    limitations: {
      canGenerateCover: false,
      canExportEPUB: false,
      prioritySupport: false,
      maxBooksPerMonth: 3,
    },
  },
  pro: {
    monthly: {
      price: 9.99,
      name: 'Pro Monthly',
      maxPages: 200,
      maxChapters: 25,
      features: [
        'Generate 200-page eBook',
        'HD Book Cover',
        'WYSIWYG Editor',
        'PDF Download',
        'Table of Contents',
      ],
    },
    yearly: {
      price: 99.99,
      name: 'Pro Yearly',
      maxPages: 200,
      maxChapters: 25,
      features: [
        'Generate 200-page eBook',
        'HD Book Cover',
        'WYSIWYG Editor',
        'PDF Download',
        'Table of Contents',
      ],
    },
  },
  premium: {
    monthly: {
      price: 29.99,
      name: 'Premium Monthly',
      maxPages: 500,
      maxChapters: 62,
      features: [
        'Generate 500-page eBook',
        'HD Book Cover',
        'WYSIWYG Editor',
        'PDF Download',
        'Table of Contents',
      ],
    },
    yearly: {
      price: 299.99,
      name: 'Premium Yearly',
      maxPages: 500,
      maxChapters: 62,
      features: [
        'Generate 500-page eBook',
        'HD Book Cover',
        'WYSIWYG Editor',
        'PDF Download',
        'Table of Contents',
      ],
    },
  },
  elite: {
    monthly: {
      price: 59.99,
      name: 'Elite Monthly',
      maxPages: 1000,
      maxChapters: 125,
      features: [
        'Generate 1000-page eBook',
        'Ultra HD Book Cover',
        'Advanced WYSIWYG Editor',
        'PDF & EPUB Export',
        'Priority Support',
      ],
    },
    yearly: {
      price: 599.99,
      name: 'Elite Yearly',
      maxPages: 1000,
      maxChapters: 125,
      features: [
        'Generate 1000-page eBook',
        'Ultra HD Book Cover',
        'Advanced WYSIWYG Editor',
        'PDF & EPUB Export',
        'Priority Support',
      ],
    },
  },
}

// Helper function to get user's plan limits
const getUserPlanLimits = (user: User | null) => {
  if (!user || user.planType === 'free') {
    return {
      ...plans.free,
      billingCycle: 'free' as const,
      isFree: true,
    }
  }

  // Type-safe plan access
  const planKey = user.planType
  const plan = plans[planKey]

  if (!plan) {
    return {
      ...plans.free,
      billingCycle: 'free' as const,
      isFree: true,
    }
  }

  const billingCycle = user.billingCycle || 'monthly'

  // For paid plans, access the monthly/yearly details
  const planDetails =
    (plan as PlanDetails)[billingCycle as keyof PlanDetails] ||
    (plan as PlanDetails).monthly

  return {
    ...planDetails,
    billingCycle: billingCycle as 'monthly' | 'yearly',
    isFree: false,
    subscriptionStatus: user.subscriptionStatus || 'active',
  }
}

// Helper to check if user can create more books this month
const canCreateMoreBooks = (user: User): boolean => {
  const planLimits = getUserPlanLimits(user)

  if (planLimits.isFree) {
    // Free users: check monthly limit
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    const lastBookMonth = user.lastBookGeneratedAt
      ? new Date(user.lastBookGeneratedAt).getMonth()
      : -1
    const lastBookYear = user.lastBookGeneratedAt
      ? new Date(user.lastBookGeneratedAt).getFullYear()
      : -1

    if (currentMonth === lastBookMonth && currentYear === lastBookYear) {
      return (
        user.totalBooksGenerated <
        (planLimits.limitations?.maxBooksPerMonth || 3)
      )
    } else {
      return true // New month, reset counter
    }
  }

  // Paid users have higher limits
  return (
    user.totalBooksGenerated < (planLimits.limitations?.maxBooksPerMonth || 100)
  )
}

// Helper to get upgrade price
const getUpgradePrice = (
  currentPlan: string,
  currentBilling: string,
  newPlan: string,
  newBilling: string
): number => {
  if (currentPlan === 'free') {
    const targetPlan = plans[newPlan as keyof PlansConfig] as PlanDetails
    return targetPlan
      ? targetPlan[newBilling as keyof PlanDetails]?.price || 0
      : 0
  }

  // Calculate prorated upgrade price
  const currentPlanObj = plans[currentPlan as keyof PlansConfig] as PlanDetails
  const newPlanObj = plans[newPlan as keyof PlansConfig] as PlanDetails

  if (!currentPlanObj || !newPlanObj) return 0

  const currentPrice =
    currentPlanObj[currentBilling as keyof PlanDetails]?.price || 0
  const newPrice = newPlanObj[newBilling as keyof PlanDetails]?.price || 0

  // Simple upgrade logic
  return Math.max(0, newPrice - currentPrice)
}

module.exports = {
  plans,
  getUserPlanLimits,
  canCreateMoreBooks,
  getUpgradePrice,
}

export type { User, PlanFeature, PlanDetails, PlansConfig }
