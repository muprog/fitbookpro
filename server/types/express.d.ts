// types/express.d.ts
import express = require('express')

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string
        _id: string
        email: string
      }
      affiliate?: {
        affiliateId: string
        email: string
        affiliateCode: string
        affiliateData: {
          _id: string
          name: string
          email: string
          affiliateCode: string
          website?: string
          isVerified: boolean
          createdAt?: Date
          updatedAt?: Date
        }
      }
      file?: Express.Multer.File // Add this line for single file uploads
      files?: {
        // Add this if you need multiple files
        [fieldname: string]: Express.Multer.File[]
      }
    }
  }
}

// This makes the file a module
export {}
