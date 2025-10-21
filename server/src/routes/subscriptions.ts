// import express = require('express')
// const User = require('../models/User')
// const authenticateToken = require('../middleware/auth')
// const { getUserPlanLimits } = require('../config/plans')

// const router = express.Router()

// // Get current user's plan info
// router.get('/my-plan', authenticateToken, async (req, res) => {
//   try {
//     const user = await User.findById(req.user?._id)
//     if (!user) {
//       return res.status(404).json({ error: 'User not found' })
//     }

//     const userPlan = getUserPlanLimits(user)

//     //console.log('📊 User plan loaded:', user.email, userPlan.name)

//     res.json({
//       success: true,
//       plan: userPlan,
//       usage: {
//         totalBooksGenerated: user.totalBooksGenerated,
//         lastBookGeneratedAt: user.lastBookGeneratedAt,
//       },
//     })
//   } catch (error) {
//     //console.error('❌ Get plan error:', error)
//     res.status(500).json({ error: 'Failed to get plan info' })
//   }
// })

// // Record book generation
// router.post('/record-book-generation', authenticateToken, async (req, res) => {
//   try {
//     const user = await User.findById(req.user?._id)
//     if (!user) {
//       return res.status(404).json({ error: 'User not found' })
//     }

//     user.totalBooksGenerated += 1
//     user.lastBookGeneratedAt = new Date()
//     await user.save()

//     //console.log('📈 Book generation recorded for user:', user.email,'Total:',user.totalBooksGenerated)

//     res.json({
//       success: true,
//       totalBooksGenerated: user.totalBooksGenerated,
//     })
//   } catch (error) {
//     //console.error('❌ Record book generation error:', error)
//     res.status(500).json({ error: 'Failed to record book generation' })
//   }
// })
// module.exports = router
