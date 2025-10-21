// models/AffiliateClick.ts
import mongoose = require('mongoose')

export interface IAffiliateClick extends mongoose.Document {
  affiliateCode: string
  ipAddress?: string
  userAgent?: string
  referrer?: string
  createdAt?: Date
}

const affiliateClickSchema = new mongoose.Schema<IAffiliateClick>(
  {
    affiliateCode: {
      type: String,
      required: true,
      index: true,
    },
    ipAddress: {
      type: String,
      trim: true,
    },
    userAgent: {
      type: String,
    },
    referrer: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

// Index for better performance
affiliateClickSchema.index({ affiliateCode: 1, createdAt: -1 })

const AffiliateClick = mongoose.model<IAffiliateClick>(
  'AffiliateClick',
  affiliateClickSchema
)
module.exports = AffiliateClick
