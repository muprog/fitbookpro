import dotenv = require('dotenv')
dotenv.config()

import express = require('express')
import cors = require('cors')
import mongoose = require('mongoose')
import type User = require('./models/User')
import cookieParser = require('cookie-parser')
const path = require('path')
const authRoute = require('./routes/auth')
const bookRoute = require('./routes/books')
const subscriptionRoutes = require('./routes/subscriptions')
const aiGenerationRoute = require('./routes/ai-generation')
const passport = require('./config/passport')
const {
  trackAffiliateClick,
  trackAffiliateReferral,
  trackAffiliateConversion,
} = require('./utils/affiliateTracker')
const PORT = process.env.PORT
// declare global {
//   namespace Express {
//     interface Request {
//       user?: User.IUser
//     }
//   }
// }

const app = express()

app.use(passport.initialize())
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
)
app.use(express.json())
app.use(cookieParser())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.get('/debug-cookies', (req, res) => {
  console.log('Cookies received:', req.cookies)
  res.json({
    cookies: req.cookies,
    headers: req.headers.cookie,
  })
})
app.use('/api/auth', authRoute)
app.use('/api/user', require('./routes/user'))
app.use('/api/books', require('./routes/books'))
app.use('/api/payments', require('./routes/payments'))
app.use('/api/affiliates', require('./routes/affiliates'))
app.get('/', async (req, res) => {
  const { ref } = req.query

  if (ref) {
    await trackAffiliateClick(ref as string, {
      ipAddress: req.ip,
      userAgent: req.get('User-Agent'),
      referrer: req.get('Referer'),
    })

    // Store in cookie for 30 days
    res.cookie('affiliate_ref', ref, {
      maxAge: 30 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    })
  }

  // Your normal homepage logic
  res.render('homepage')
})
mongoose
  .connect(process.env.MONGODB_URI!)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log('Connection failed:', err))
app.listen(PORT, () => {
  console.log(`server is running on ${PORT}`)
})
