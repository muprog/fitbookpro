// models/AffiliateReferral.ts
import mongoose = require('mongoose')

export interface IAffiliateReferral extends mongoose.Document {
  affiliateCode: string
  customerId: mongoose.Types.ObjectId
  customerEmail?: string
  referredAt: Date
  hasConverted: boolean
  convertedAt?: Date
  conversionPlan?: string
  commission?: number
  planUpgradedAt?: Date
}

const affiliateReferralSchema = new mongoose.Schema<IAffiliateReferral>(
  {
    affiliateCode: {
      type: String,
      required: true,
      index: true,
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    customerEmail: {
      type: String,
    },
    referredAt: {
      type: Date,
      default: Date.now,
    },
    hasConverted: {
      type: Boolean,
      default: false,
    },
    convertedAt: {
      type: Date,
    },
    conversionPlan: {
      type: String,
      enum: ['free', 'pro', 'premium', 'elite'],
    },
    commission: {
      type: Number,
      default: 0,
    },
    planUpgradedAt: { type: Date },
  },
  {
    timestamps: true,
  }
)

affiliateReferralSchema.index({ affiliateCode: 1, referredAt: -1 })
affiliateReferralSchema.index({ customerId: 1 }, { unique: true })

const AffiliateReferral = mongoose.model<IAffiliateReferral>(
  'AffiliateReferral',
  affiliateReferralSchema
)
module.exports = AffiliateReferral
