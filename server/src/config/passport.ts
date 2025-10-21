// const passport = require('passport')
// const GoogleStrategy = require('passport-google-oauth20').Strategy
// const User = require('../models/User')

// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL: '/api/auth/google/callback',
//     },
//     async (accessToken: any, refreshToken: any, profile: any, done: any) => {
//       try {
//         // Check if user already exists
//         let user = await User.findOne({
//           $or: [{ email: profile.emails[0].value }, { googleId: profile.id }],
//         })

//         if (user) {
//           // Update Google ID if not set
//           if (!user.googleId) {
//             user.googleId = profile.id
//             await user.save()
//           }
//           return done(null, user)
//         } else {
//           // Create new user
//           user = await User.create({
//             googleId: profile.id,
//             name: profile.displayName,
//             email: profile.emails[0].value,
//             password: '', // Empty password for Google users
//             isVerified: true, // Google users are automatically verified
//           })
//           return done(null, user)
//         }
//       } catch (error) {
//         return done(error, null)
//       }
//     }
//   )
// )

// // Since you're using JWT, you don't need session serialization
// // but Passport requires these functions
// passport.serializeUser((user: any, done: any) => {
//   done(null, user.id)
// })

// passport.deserializeUser(async (id: any, done: any) => {
//   try {
//     const user = await User.findById(id)
//     done(null, user)
//   } catch (error) {
//     done(error, null)
//   }
// })

// module.exports = passport
const passport = require('passport')
const GoogleStrategy = require('passport-google-oauth20').Strategy
const User = require('../models/User')
const bcrypt = require('bcryptjs')

// Validate environment variables
if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  throw new Error('Google OAuth environment variables are missing')
}

// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL: '/api/auth/google/callback',
//     },
//     async (accessToken: any, refreshToken: any, profile: any, done: any) => {
//       try {
//         const email = profile.emails[0].value

//         // Check if user exists
//         let user = await User.findOne({ email })

//         if (user) {
//           // CASE 1: User exists with Google OAuth (has googleId) - ALLOW
//           if (user.googleId) {
//             return done(null, user)
//           }

//           // CASE 2: User exists with manual registration (has password, no googleId) - BLOCK
//           if (user.password && !user.googleId) {
//             return done(
//               new Error(
//                 'This email is already registered with email/password. Please sign in with your password.'
//               ),
//               null
//             )
//           }
//         }

//         // CASE 3: New user - CREATE with Google OAuth
//         user = await User.create({
//           googleId: profile.id,
//           name: profile.displayName,
//           email: email,
//           password: '', // Empty password for Google users
//           isVerified: true,
//           authMethod: 'google', // Track auth method
//         })

//         return done(null, user)
//       } catch (error) {
//         return done(error, null)
//       }
//     }
//   )
// )

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: '/api/auth/google/callback',
    },
    async (accessToken: any, refreshToken: any, profile: any, done: any) => {
      try {
        const email = profile.emails[0].value

        // Check if user exists
        let user = await User.findOne({ email })

        if (user) {
          // CASE 1: User exists with Google OAuth (has googleId) - ALLOW
          if (user.googleId) {
            return done(null, user)
          }

          // CASE 2: User exists with manual registration (has password, no googleId) - BLOCK
          if (user.password && !user.googleId) {
            // Pass an object with redirect information instead of Error
            return done(null, false, {
              message: 'manual_registration_exists',
              email: email,
            })
          }
        }

        // CASE 3: New user - CREATE with Google OAuth
        user = await User.create({
          googleId: profile.id,
          name: profile.displayName,
          email: email,
          password: '',
          isVerified: true,
          authMethod: 'google',
        })

        return done(null, user)
      } catch (error) {
        return done(error, null)
      }
    }
  )
)

// Rest of your passport code remains the same...
passport.serializeUser((user: any, done: any) => {
  done(null, user.id)
})

passport.deserializeUser(async (id: any, done: any) => {
  try {
    const user = await User.findById(id)
    done(null, user)
  } catch (error) {
    done(error, null)
  }
})

module.exports = passport
