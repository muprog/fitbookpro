// // import { Schema, model, Document } =require('mongoose');

// import mongoose = require('mongoose')
// // Interface for User document
// export interface IUser extends mongoose.Document {
//   name: string
//   email: string
//   password: string
//   googleId?: string
//   createdAt?: Date
//   updatedAt?: Date
//   isVerified?: boolean
//   otp?: string
//   authMethod?: 'local' | 'google'
//   otpExpires?: Date
//   resetOtp?: String
//   resetOtpExpiry?: Date
// }

// // User schema
// const userSchema = new mongoose.Schema<IUser>(
//   {
//     name: {
//       type: String,
//       required: true,
//       trim: true,
//       maxlength: [50, 'Name cannot be more than 50 characters'],
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     password: {
//       type: String,
//       required: function (this: any): boolean {
//         return !this.googleId // Only required if not using Google OAuth
//       },
//     },
//     planType: {
//       type: String,
//       enum: ['free', 'pro', 'premium', 'elite'],
//       default: 'free'
//     },
//     billingCycle: {
//       type: String,
//       enum: ['monthly', 'yearly'],
//       default: 'monthly'
//     },
//     subscriptionStatus: {
//       type: String,
//       enum: ['active', 'canceled', 'expired'],
//       default: 'active'
//     },
//     subscriptionExpiry: {
//       type: Date
//     },
//     googleId: {
//       type: String,
//     },
//     createdAt: { type: Date },
//     updatedAt: { type: Date },
//     isVerified: { type: Boolean, default: false },
//     otp: { type: String },
//     otpExpires: { type: Date },
//     resetOtp: { type: String },
//     resetOtpExpiry: { type: Date },
//     authMethod: {
//       type: String,
//       enum: ['local', 'google'],
//       default: 'local',
//     },
//   },
//   {
//     timestamps: true, // Adds createdAt and updatedAt automatically
//   }
// )

// const User = mongoose.model<IUser>('User', userSchema)
// module.exports = User

import mongoose = require('mongoose')

export interface IUser extends mongoose.Document {
  userId?: string
  name: string
  email: string
  password: string
  googleId?: string
  createdAt?: Date
  updatedAt?: Date
  isVerified?: boolean
  otp?: string
  authMethod?: 'local' | 'google'
  otpExpires?: Date
  resetOtp?: String
  resetOtpExpiry?: Date

  // ✅ SUBSCRIPTION FIELDS
  planType: string
  billingCycle: string
  subscriptionStatus: string
  subscriptionExpiry?: Date
  paypalSubscriptionId?: string
  paypalOrderId?: string
  paypalPayerId?: string
  totalBooksGenerated: number
  lastBookGeneratedAt?: Date
  trialUsed: boolean
  upgradeHistory: Array<{
    fromPlan: string
    toPlan: string
    billingCycle: string
    upgradedAt: Date
    amount: number
  }>
  remainingPages: number

  paymentMethod?: string
  lastPaymentDate?: Date
  orderId?: string
}

// User schema
const userSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters'],
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: function (this: any): boolean {
        return !this.googleId
      },
    },

    // ✅ ENHANCED SUBSCRIPTION FIELDS
    planType: {
      type: String,
      enum: ['free', 'pro', 'premium', 'elite'],
      default: 'free',
    },
    billingCycle: {
      type: String,
      enum: ['monthly', 'yearly'],
      default: 'monthly',
    },
    subscriptionStatus: {
      type: String,
      enum: ['active', 'canceled', 'expired', 'trial'],
      default: 'active',
    },
    subscriptionExpiry: {
      type: Date,
    },

    // ✅ PAYMENT INTEGRATION FIELDS
    paypalSubscriptionId: {
      type: String,
      sparse: true, // Allows multiple null values
    },
    paypalOrderId: {
      type: String,
      sparse: true,
    },
    paypalPayerId: {
      type: String,
      sparse: true,
    },

    // ✅ USAGE TRACKING
    totalBooksGenerated: {
      type: Number,
      default: 0,
    },
    lastBookGeneratedAt: {
      type: Date,
    },

    // ✅ TRIAL MANAGEMENT
    trialUsed: {
      type: Boolean,
      default: false,
    },

    // ✅ UPGRADE HISTORY
    upgradeHistory: [
      {
        fromPlan: {
          type: String,
          enum: ['free', 'pro', 'premium', 'elite'],
        },
        toPlan: {
          type: String,
          enum: ['free', 'pro', 'premium', 'elite'],
        },
        billingCycle: {
          type: String,
          enum: ['monthly', 'yearly'],
        },
        upgradedAt: {
          type: Date,
          default: Date.now,
        },
        amount: {
          type: Number, // Amount paid for upgrade
          default: 0,
        },
      },
    ],

    googleId: {
      type: String,
    },
    createdAt: { type: Date },
    updatedAt: { type: Date },
    isVerified: { type: Boolean, default: false },
    otp: { type: String },
    otpExpires: { type: Date },
    resetOtp: { type: String },
    resetOtpExpiry: { type: Date },
    authMethod: {
      type: String,
      enum: ['local', 'google'],
      default: 'local',
    },
    remainingPages: {
      type: Number,
      default: function () {
        const planLimits = {
          free: 14,
          pro: 200,
          premium: 500,
          elite: 1000,
        } as const // Add 'as const' for better typing

        return planLimits[this.planType as keyof typeof planLimits] || 14
      },
    },
    paymentMethod: {
      type: String,
      enum: ['paypal', 'stripe', 'crypto'],
    },
    lastPaymentDate: {
      type: Date,
    },
    orderId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

const User = mongoose.model<IUser>('User', userSchema)
module.exports = User
