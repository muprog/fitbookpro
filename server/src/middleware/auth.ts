import express = require('express')
import type User = require('../models/User')
const jwt = require('jsonwebtoken')

const authenticateToken = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  const token = req.cookies?.token
  console.log(
    '🔐 Auth middleware - Cookie token:',
    token ? 'Present' : 'Missing'
  )
  console.log('🔐 Auth middleware - All cookies:', req.cookies)
  if (!token) {
    console.log('❌ Auth middleware - No token found')
    return res.status(401).json({ authenticated: false })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    console.log('✅ Auth middleware - Token valid, user:', decoded)
    req.user = decoded
    next()
  } catch (error) {
    console.error('❌ Auth middleware - Token invalid:', error)
    return res.status(401).json({ authenticated: false })
  }
}

module.exports = authenticateToken
