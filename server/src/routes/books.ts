import express = require('express')
const router = express.Router()
const Book = require('../models/Book')
const User = require('../models/User')
const authenticateToken = require('../middleware/auth')
const upload = require('../config/multer')
const fs = require('fs')
const path = require('path')

// router.post(
//   '/',
//   authenticateToken,
//   upload.single('pdf'),
//   async (req: express.Request, res: express.Response) => {
//     try {
//       // Check if user exists
//       if (!req.user) {
//         return res.status(401).json({
//           success: false,
//           error: 'User not authenticated',
//         })
//       }

//       const { title, author, content, chapters, pages, cover, cover_template } =
//         req.body

//       // Validation
//       if (!title || !content) {
//         // If PDF was uploaded but validation fails, delete the uploaded file
//         if (req.file) {
//           fs.unlinkSync(req.file.path)
//         }
//         return res.status(400).json({
//           success: false,
//           error: 'Title and content are required',
//         })
//       }

//       // Check if PDF file was uploaded
//       if (!req.file) {
//         return res.status(400).json({
//           success: false,
//           error: 'PDF file is required',
//         })
//       }

//       // Create new book with PDF file info
//       const book = new Book({
//         user_id: req.user.userId,
//         title,
//         author: author || '',
//         content,
//         chapters: chapters || 1,
//         pages: pages || 1,
//         cover: cover || '',
//         cover_template: cover_template || 'template1',
//         pdf_path: req.file.path,
//         pdf_filename: req.file.filename,
//         file_size: req.file.size,
//       })

//       await book.save()

//       res.status(201).json({
//         success: true,
//         book: {
//           id: book._id,
//           title: book.title,
//           author: book.author,
//           chapters: book.chapters,
//           pages: book.pages,
//           pdf_filename: book.pdf_filename,
//           file_size: book.file_size,
//           created_at: book.created_at,
//         },
//       })
//     } catch (error) {
//       // If error occurred and file was uploaded, delete it
//       if (req.file) {
//         fs.unlinkSync(req.file.path)
//       }
//       console.error('Create book error:', error)
//       res.status(500).json({
//         success: false,
//         error: 'Internal server error',
//       })
//     }
//   }
// )

// router.post(
//   '/',
//   authenticateToken,
//   upload.single('pdf'),
//   async (req: express.Request, res: express.Response) => {
//     try {
//       if (!req.user) {
//         return res.status(401).json({
//           success: false,
//           error: 'User not authenticated',
//         })
//       }

//       const { title, author, content, chapters, pages, cover, cover_template } =
//         req.body

//       if (!title || !content) {
//         if (req.file) {
//           fs.unlinkSync(req.file.path)
//         }
//         return res.status(400).json({
//           success: false,
//           error: 'Title and content are required',
//         })
//       }

//       if (!req.file) {
//         return res.status(400).json({
//           success: false,
//           error: 'PDF file is required',
//         })
//       }

//       // Get user and check remaining pages
//       const user = await User.findById(req.user.userId)
//       if (!user) {
//         return res.status(404).json({
//           success: false,
//           error: 'User not found',
//         })
//       }

//       const requestedPages = parseInt(pages) || 1

//       // Check if user has enough pages
//       if (user.remainingPages < requestedPages) {
//         if (req.file) {
//           fs.unlinkSync(req.file.path)
//         }
//         return res.status(400).json({
//           success: false,
//           error: `Insufficient pages. You have ${user.remainingPages} pages remaining but requested ${requestedPages}.`,
//         })
//       }

//       // Deduct pages from user's remaining pages
//       user.remainingPages -= requestedPages
//       user.totalBooksGenerated += 1
//       user.lastBookGeneratedAt = new Date()
//       await user.save()

//       // Create new book
//       const book = new Book({
//         user_id: req.user.userId,
//         title,
//         author: author || '',
//         content,
//         chapters: chapters || 1,
//         pages: requestedPages,
//         cover: cover || '',
//         cover_template: cover_template || 'template1',
//         pdf_path: req.file.path,
//         pdf_filename: req.file.filename,
//         file_size: req.file.size,
//       })

//       await book.save()

//       res.status(201).json({
//         success: true,
//         book: {
//           id: book._id,
//           title: book.title,
//           author: book.author,
//           chapters: book.chapters,
//           pages: book.pages,
//           pdf_filename: book.pdf_filename,
//           file_size: book.file_size,
//           created_at: book.created_at,
//         },
//         remainingPages: user.remainingPages, // Return updated remaining pages
//       })
//     } catch (error) {
//       if (req.file) {
//         fs.unlinkSync(req.file.path)
//       }
//       console.error('Create book error:', error)
//       res.status(500).json({
//         success: false,
//         error: 'Internal server error',
//       })
//     }
//   }
// )

router.post(
  '/',
  authenticateToken,
  upload.single('pdf'),
  async (req: express.Request, res: express.Response) => {
    let book = null

    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'User not authenticated',
        })
      }

      const { title, author, content, chapters, pages, cover, cover_template } =
        req.body

      if (!title || !content) {
        if (req.file) {
          fs.unlinkSync(req.file.path)
        }
        return res.status(400).json({
          success: false,
          error: 'Title and content are required',
        })
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: 'PDF file is required',
        })
      }

      // Get user and check remaining pages
      const user = await User.findById(req.user.userId)
      if (!user) {
        if (req.file) {
          fs.unlinkSync(req.file.path)
        }
        return res.status(404).json({
          success: false,
          error: 'User not found',
        })
      }

      const requestedPages = parseInt(pages) || 1

      // Check if user has enough pages
      if (user.remainingPages < requestedPages) {
        if (req.file) {
          fs.unlinkSync(req.file.path)
        }
        return res.status(400).json({
          success: false,
          error: `Insufficient pages. You have ${user.remainingPages} pages remaining but requested ${requestedPages}.`,
        })
      }

      // ========== SERVER-SIDE PDF VALIDATION ==========
      console.log('🔍 Validating uploaded PDF file...')
      console.log('PDF file info:', {
        originalname: req.file.originalname,
        size: req.file.size,
        path: req.file.path,
        mimetype: req.file.mimetype,
      })

      // Check 1: Basic file size validation
      if (req.file.size < 2000) {
        console.error('❌ PDF validation failed: File too small')
        fs.unlinkSync(req.file.path)
        return res.status(400).json({
          success: false,
          error:
            'Generated PDF is too small (corrupted). Please try generating the book again.',
        })
      }

      // Check 2: MIME type validation
      if (req.file.mimetype !== 'application/pdf') {
        console.error('❌ PDF validation failed: Invalid MIME type')
        fs.unlinkSync(req.file.path)
        return res.status(400).json({
          success: false,
          error: 'Uploaded file is not a valid PDF.',
        })
      }

      // Check 3: PDF header validation (check if it's actually a PDF file)
      try {
        const fileBuffer = fs.readFileSync(req.file.path)
        const fileHeader = fileBuffer.slice(0, 5).toString()

        // Check for PDF magic number "%PDF-"
        if (!fileHeader.startsWith('%PDF-')) {
          console.error('❌ PDF validation failed: Invalid PDF header')
          fs.unlinkSync(req.file.path)
          return res.status(400).json({
            success: false,
            error: 'Uploaded file is not a valid PDF file.',
          })
        }

        // Check 4: File size vs expected pages ratio
        // Rough estimate: 1 page ≈ 10-50KB for text content
        const minExpectedSize = requestedPages * 5000 // 5KB per page minimum
        const maxExpectedSize = requestedPages * 100000 // 100KB per page maximum

        if (req.file.size < minExpectedSize) {
          console.warn(
            '⚠️ PDF validation warning: File size seems small for page count'
          )
          // Don't fail here, just log warning
        }

        if (req.file.size > maxExpectedSize) {
          console.warn(
            '⚠️ PDF validation warning: File size seems large for page count'
          )
          // Don't fail here, just log warning
        }

        console.log('✅ PDF validation passed:', {
          fileSize: req.file.size,
          header: fileHeader,
          pages: requestedPages,
          sizePerPage: (req.file.size / requestedPages).toFixed(2) + ' bytes',
        })
      } catch (fileError) {
        console.error('❌ PDF file read error:', fileError)
        if (req.file) {
          fs.unlinkSync(req.file.path)
        }
        return res.status(400).json({
          success: false,
          error: 'Cannot read uploaded PDF file.',
        })
      }

      // Deduct pages from user's remaining pages
      user.remainingPages -= requestedPages
      user.totalBooksGenerated += 1
      user.lastBookGeneratedAt = new Date()
      await user.save()

      // Create new book
      book = new Book({
        user_id: req.user.userId,
        title,
        author: author || '',
        content,
        chapters: chapters || 1,
        pages: requestedPages,
        cover: cover || '',
        cover_template: cover_template || 'template1',
        pdf_path: req.file.path,
        pdf_filename: req.file.filename,
        file_size: req.file.size,
      })

      await book.save()

      console.log('✅ Book saved successfully with validated PDF')

      res.status(201).json({
        success: true,
        book: {
          id: book._id,
          title: book.title,
          author: book.author,
          chapters: book.chapters,
          pages: book.pages,
          pdf_filename: book.pdf_filename,
          file_size: book.file_size,
          created_at: book.created_at,
        },
        remainingPages: user.remainingPages,
      })
    } catch (error: any) {
      console.error('💥 Create book error:', error)

      // Cleanup: Delete uploaded file and book record if created
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path)
      }

      // If book was created but something else failed, delete it
      if (book && book._id) {
        try {
          await Book.findByIdAndDelete(book._id)
          console.log('🗑️ Cleaned up book record due to error')
        } catch (deleteError) {
          console.error('Error cleaning up book record:', deleteError)
        }
      }

      // Restore user's pages if they were deducted
      if (req.user && req.user.userId) {
        try {
          const user = await User.findById(req.user.userId)
          if (user) {
            const requestedPages = parseInt(req.body.pages) || 1
            user.remainingPages += requestedPages
            await user.save()
            console.log('↩️ Restored user pages due to error')
          }
        } catch (userError) {
          console.error('Error restoring user pages:', userError)
        }
      }

      res.status(500).json({
        success: false,
        error: 'Internal server error: ' + error.message,
      })
    }
  }
)

router.get('/download/:id', authenticateToken, async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'User not authenticated',
      })
    }

    const book = await Book.findOne({
      _id: req.params.id,
      user_id: req.user.userId,
    })

    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found',
      })
    }

    if (!book.pdf_path || !fs.existsSync(book.pdf_path)) {
      return res.status(404).json({
        success: false,
        error: 'PDF file not found',
      })
    }

    // Set headers for file download
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${book.title}.pdf"`
    )

    // Stream the file
    const fileStream = fs.createReadStream(book.pdf_path)
    fileStream.pipe(res)
  } catch (error) {
    console.error('Download book error:', error)
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    })
  }
})

// GET /api/books - Get user's books
router.get(
  '/',
  authenticateToken,
  async (req: express.Request, res: express.Response) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'User not authenticated',
        })
      }

      const books = await Book.find({ user_id: req.user.userId })
        .sort({ created_at: -1 })
        .select('title author chapters pages pdf_filename file_size created_at')

      res.json({
        success: true,
        books,
      })
    } catch (error) {
      console.error('Get books error:', error)
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)

// DELETE /api/books/:id - Delete book and its PDF file
router.delete(
  '/:id',
  authenticateToken,
  async (req: express.Request, res: express.Response) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'User not authenticated',
        })
      }

      const book = await Book.findOne({
        _id: req.params.id,
        user_id: req.user.userId,
      })

      if (!book) {
        return res.status(404).json({
          success: false,
          error: 'Book not found',
        })
      }

      // Delete the PDF file from filesystem
      if (book.pdf_path && fs.existsSync(book.pdf_path)) {
        fs.unlinkSync(book.pdf_path)
      }

      // Delete the book from database
      await Book.findByIdAndDelete(req.params.id)

      res.json({
        success: true,
        message: 'Book deleted successfully',
      })
    } catch (error) {
      console.error('Delete book error:', error)
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)
// routes/books.ts - Add this route
// routes/books.ts - Add this route
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'User not authenticated',
      })
    }

    const book = await Book.findOne({
      _id: req.params.id,
      user_id: req.user.userId,
    })

    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found',
      })
    }

    res.json({
      success: true,
      book,
    })
  } catch (error) {
    console.error('Get book error:', error)
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    })
  }
})
router.put(
  '/:id',
  authenticateToken,
  async (req: express.Request, res: express.Response) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'User not authenticated',
        })
      }

      const { title, content } = req.body

      // Validation
      if (!title) {
        return res.status(400).json({
          success: false,
          error: 'Title is required',
        })
      }

      const book = await Book.findOneAndUpdate(
        {
          _id: req.params.id,
          user_id: req.user.userId,
        },
        {
          title,
          content: content || '',
          updated_at: new Date(),
        },
        { new: true }
      )

      if (!book) {
        return res.status(404).json({
          success: false,
          error: 'Book not found',
        })
      }

      res.json({
        success: true,
        book,
      })
    } catch (error) {
      console.error('Update book error:', error)
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)

module.exports = router
