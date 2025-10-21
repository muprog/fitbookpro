// // config/multer.ts
// import multer = require('multer')
// import path = require('path')
// import express = require('express')

// // Configure storage for PDF files
// const storage = multer.diskStorage({
//   destination: (req: express.Request, file: Express.Multer.File, cb) => {
//     // Create uploads directory if it doesn't exist
//     const fs = require('fs')
//     const dir = 'uploads/books/'
//     if (!fs.existsSync(dir)) {
//       fs.mkdirSync(dir, { recursive: true })
//     }
//     cb(null, dir)
//   },
//   filename: (req: express.Request, file: Express.Multer.File, cb) => {
//     // Generate unique filename: timestamp + random number + original name
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
//     cb(null, 'book-' + uniqueSuffix + path.extname(file.originalname))
//   },
// })

// // File filter for PDFs only
// const fileFilter = (
//   req: express.Request,
//   file: Express.Multer.File,
//   cb: multer.FileFilterCallback
// ) => {
//   if (file.mimetype === 'application/pdf') {
//     cb(null, true)
//   } else {
//     cb(new Error('Only PDF files are allowed'))
//   }
// }

// const upload = multer({
//   storage: storage,
//   fileFilter: fileFilter,
//   // limits: {
//   //   fileSize: 10 * 1024 * 1024, // 10MB limit
//   // },
// })

// module.exports = upload

// config/multer.ts
import multer = require('multer')
import path = require('path')
import express = require('express')

const storage = multer.diskStorage({
  destination: (req: express.Request, file: Express.Multer.File, cb) => {
    const fs = require('fs')
    const dir = 'uploads/books/'
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    cb(null, dir)
  },
  filename: (req: express.Request, file: Express.Multer.File, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    const safeTitle = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')
    cb(null, `book-${uniqueSuffix}-${safeTitle}`)
  },
})

const fileFilter = (
  req: express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true)
  } else {
    cb(new Error('Only PDF files are allowed. Please upload a PDF file.'))
  }
}

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fieldSize: Infinity, // Unlimited field size
    fileSize: Infinity, // Unlimited file size
  },
})

module.exports = upload
