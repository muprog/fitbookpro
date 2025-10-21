// // routes/ai-generation.js
// import express = require('express')
// const { OpenAI } = require('openai')
// const authenticateToken = require('../middleware/auth')

// const router = express.Router()

// // Initialize OpenAI
// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// })

// // Generate content (TOC or Chapter)
// router.post(
//   '/generate-content',
//   authenticateToken,
//   async (req: any, res: any) => {
//     try {
//       const {
//         type,
//         title,
//         author,
//         chapters,
//         chapterNumber,
//         chapterTitle,
//         tokensPerChapter = 3000,
//       } = req.body

//       //console.log('🤖 AI Generation request:', type, 'for:', title)

//       if (!title) {
//         return res.status(400).json({
//           success: false,
//           error: 'Book title is required',
//         })
//       }

//       let prompt = ''
//       let maxTokens = tokensPerChapter

//       if (type === 'toc') {
//         // Generate Table of Contents and Title Page
//         prompt = `
// Generate a professional title page and table of contents for an ebook titled "${title}"${
//           author ? ` authored by ${author}` : ''
//         } with ${chapters} chapters.

// Requirements:
// 1. Create an elegant title page with the book title and author
// 2. Generate a detailed table of contents with chapter titles that are engaging and relevant to the book's theme
// 3. Use clean, semantic HTML without inline styles
// 4. Include proper heading structure with <h1> for title, <h2> for section headings
// 5. Make the chapter titles creative and compelling

// Format the response as clean HTML that can be directly inserted into a web page.
//       `.trim()
//         maxTokens = 1000
//       } else if (type === 'chapter') {
//         // Generate Chapter Content
//         prompt = `
// You are writing an ebook titled "${title}"${author ? ` by ${author}` : ''}.

// Write Chapter ${chapterNumber}: "${chapterTitle}".

// Requirements:
// 1. Write comprehensive, engaging, and well-structured content
// 2. Use semantic HTML tags only (no inline styles)
// 3. Create rich narrative with character development, dialogue, and descriptive scenes
// 4. Make it approximately 8-12 pages worth of content
// 5. Ensure the content flows naturally and maintains reader interest
// 6. Include paragraph breaks and proper HTML structure

// Write compelling content that would keep readers engaged throughout the chapter.
//       `.trim()
//       } else {
//         return res.status(400).json({
//           success: false,
//           error: 'Invalid type. Must be "toc" or "chapter"',
//         })
//       }

//       const completion = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: [
//           {
//             role: 'user',
//             content: prompt,
//           },
//         ],
//         max_tokens: maxTokens,
//         temperature: 0.7,
//       })

//       const content = completion.choices[0].message.content

//       //console.log('✅ AI Generation successful for:', title)

//       res.json({
//         success: true,
//         content: content,
//         type: type,
//         tokens: completion.usage?.total_tokens || 0,
//       })
//     } catch (error: any) {
//       //console.error('❌ AI Generation error:', error)

//       // Access the variables from req.body in the catch block
//       const { type, title, author, chapters, chapterNumber, chapterTitle } =
//         req.body

//       // Provide fallback content if AI fails
//       const fallbackContent =
//         type === 'toc'
//           ? `<h1>${title}</h1><p>by ${
//               author || 'Unknown Author'
//             }</p><h2>Table of Contents</h2><ol>${Array.from(
//               { length: chapters || 1 },
//               (_, i: number) => `<li>Chapter ${i + 1}</li>`
//             ).join('')}</ol>`
//           : `<h2>Chapter ${chapterNumber}: ${chapterTitle}</h2><p>This chapter explores themes related to "${title}". In a fully functional version, AI would generate engaging narrative content here.</p>`

//       res.status(500).json({
//         success: false,
//         error: 'AI generation failed: ' + error.message,
//         fallback: fallbackContent,
//       })
//     }
//   }
// )

// module.exports = router
