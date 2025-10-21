// routes/user.ts
import express = require('express')
const router = express.Router()
const User = require('../models/User')
const authenticateToken = require('../middleware/auth')

// GET /api/user/profile
router.get(
  '/profile',
  authenticateToken,
  async (req: express.Request, res: express.Response) => {
    try {
      const user = await User.findById(req.user?.userId).select('-password')

      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found',
        })
      }

      res.json({
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.planType,
          remainingPages: user.remainingPages,
        },
      })
    } catch (error) {
      console.error('Profile error:', error)
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
)

module.exports = router
