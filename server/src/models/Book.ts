// // models/Book.js
// import mongoose = require('mongoose')

// const bookSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//       trim: true,
//       maxlength: [200, 'Title cannot be more than 200 characters'],
//     },
//     author: {
//       type: String,
//       required: true,
//       trim: true,
//       maxlength: [100, 'Author name cannot be more than 100 characters'],
//     },
//     content: {
//       type: String,
//       required: true,
//     },
//     chapters: {
//       type: Number,
//       required: true,
//       min: 1,
//     },
//     pages: {
//       type: Number,
//       required: true,
//       min: 1,
//     },
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User',
//       required: true,
//     },
//     cover: {
//       type: String, // URL to cover image
//       default: '',
//     },
//     cover_template: {
//       type: String,
//       enum: ['template1', 'template2', 'template3'],
//       default: 'template1',
//     },
//     genre: {
//       type: String,
//       default: 'General',
//     },
//     isPublished: {
//       type: Boolean,
//       default: false,
//     },
//     fileName: {
//       type: String,
//       default: '',
//     },
//   },
//   {
//     timestamps: true,
//   }
// )

// // Add index for better query performance
// bookSchema.index({ userId: 1, createdAt: -1 })

// module.exports = mongoose.model('Book', bookSchema)

// models/Book.ts
import mongoose = require('mongoose')
export interface IBook extends mongoose.Document {}
const BookSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  author: {
    type: String,
    default: '',
  },
  content: {
    type: String,
    required: true,
  },
  chapters: {
    type: Number,
    default: 1,
  },
  pages: {
    type: Number,
    default: 1,
  },
  cover: {
    type: String,
    default: '',
  },
  cover_template: {
    type: String,
    default: 'template1',
  },
  pdf_path: {
    type: String,
    default: '',
  },
  pdf_filename: {
    type: String,
    default: '',
  },
  file_size: {
    type: Number,
    default: 0,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
})

// Update the updated_at field before saving
BookSchema.pre('save', function (next) {
  this.updated_at = new Date()
  next()
})

module.exports = mongoose.model('Book', BookSchema)
