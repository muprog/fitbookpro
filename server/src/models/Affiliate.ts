// import mongoose = require('mongoose')

// export interface IAffiliate extends mongoose.Document {
//   name: string
//   email: string
//   password: string
//   website?: string
//   verificationOtp?: string
//   otpExpires?: Date
//   isVerified: boolean
//   affiliateCode: string
//   createdAt?: Date
//   updatedAt?: Date
//   resetOtp?: string
//   resetOtpExpires?: Date
// }

// const affiliateSchema = new mongoose.Schema<IAffiliate>(
//   {
//     name: {
//       type: String,
//       required: [true, 'Name is required'],
//       trim: true,
//       maxlength: [50, 'Name cannot be more than 50 characters'],
//     },
//     email: {
//       type: String,
//       required: [true, 'Email is required'],
//       unique: true,
//       trim: true,
//       lowercase: true,
//       match: [
//         /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
//         'Please enter a valid email',
//       ],
//     },
//     password: {
//       type: String,
//       required: [true, 'Password is required'],
//       minlength: [6, 'Password must be at least 6 characters'],
//     },
//     website: {
//       type: String,
//       trim: true,
//     },
//     verificationOtp: {
//       type: String,
//     },
//     otpExpires: {
//       type: Date,
//     },
//     isVerified: {
//       type: Boolean,
//       default: false,
//     },
//     affiliateCode: {
//       type: String,
//       unique: true,
//       required: true,
//     },
//     resetOtp: {
//       type: String,
//     },
//     resetOtpExpires: {
//       type: Date,
//     },
//   },
//   {
//     timestamps: true,
//   }
// )

// const Affiliate = mongoose.model<IAffiliate>('Affiliate', affiliateSchema)
// module.exports = Affiliate

import mongoose = require('mongoose')

export interface IAffiliate extends mongoose.Document {
  name: string
  email: string
  password: string
  website?: string
  verificationOtp?: string
  otpExpires?: Date
  isVerified: boolean
  affiliateCode: string
  paypalEmail: string // New field - will default to email
  createdAt?: Date
  updatedAt?: Date
  resetOtp?: string
  resetOtpExpires?: Date
}

const affiliateSchema = new mongoose.Schema<IAffiliate>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please enter a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },
    website: {
      type: String,
      trim: true,
    },
    verificationOtp: {
      type: String,
    },
    otpExpires: {
      type: Date,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    affiliateCode: {
      type: String,
      unique: true,
      required: true,
    },
    paypalEmail: {
      type: String,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please enter a valid email',
      ],
      // This sets the default to the email field
      default: function () {
        return this.email
      },
    },
    resetOtp: {
      type: String,
    },
    resetOtpExpires: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
)

const Affiliate = mongoose.model<IAffiliate>('Affiliate', affiliateSchema)
module.exports = Affiliate
