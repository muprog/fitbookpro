// const nodemailer = require('nodemailer')

// const createTransporter = () => {
//   return nodemailer.createTransporter({
//     host: process.env.SMTP_HOST,
//     port: parseInt(process.env.SMTP_PORT || '587') || 587,
//     secure: false,
//     auth: {
//       user: process.env.SMTP_USER,
//       pass: process.env.SMTP_PASS,
//     },
//   })
// }

// const sendOTPEmail = async (email: string, name: string, otp: string) => {
//   try {
//     const transporter = createTransporter()

//     const mailOptions = {
//       from: `"FitBook Pro" <${process.env.SMTP_FROM_EMAIL}>`,
//       to: email,
//       subject: 'Verify Your Email - FitBook Pro Affiliate',
//       html: `
//         <!DOCTYPE html>
//         <html>
//         <head>
//           <style>
//             body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
//             .container { max-width: 600px; margin: 0 auto; padding: 20px; }
//             .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white; }
//             .content { background: #f9f9f9; padding: 30px; }
//             .otp-code { font-size: 32px; font-weight: bold; text-align: center; color: #667eea; margin: 20px 0; }
//             .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
//           </style>
//         </head>
//         <body>
//           <div class="container">
//             <div class="header">
//               <h1>FitBook Pro</h1>
//               <h2>Email Verification</h2>
//             </div>
//             <div class="content">
//               <h3>Hello ${name},</h3>
//               <p>Thank you for registering as a FitBook Pro affiliate! To complete your registration, please use the following One-Time Password (OTP) to verify your email address:</p>

//               <div class="otp-code">${otp}</div>

//               <p>This OTP will expire in 10 minutes for security reasons.</p>

//               <p>If you didn't request this verification, please ignore this email.</p>

//               <p>Best regards,<br>The FitBook Pro Team</p>
//             </div>
//             <div class="footer">
//               <p>&copy; ${new Date().getFullYear()} FitBook Pro. All rights reserved.</p>
//             </div>
//           </div>
//         </body>
//         </html>
//       `,
//     }

//     await transporter.sendMail(mailOptions)
//   } catch (error) {
//     throw new Error('Failed to send verification email')
//   }
// }

// const sendWelcomeEmail = async (
//   email: string,
//   name: string,
//   affiliateCode: string
// ) => {
//   try {
//     const transporter = createTransporter()

//     const mailOptions = {
//       from: `"FitBook Pro" <${process.env.SMTP_FROM_EMAIL}>`,
//       to: email,
//       subject: 'Welcome to FitBook Pro Affiliate Program!',
//       html: `
//         <!DOCTYPE html>
//         <html>
//         <head>
//           <style>
//             body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
//             .container { max-width: 600px; margin: 0 auto; padding: 20px; }
//             .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white; }
//             .content { background: #f9f9f9; padding: 30px; }
//             .affiliate-code { background: #667eea; color: white; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; margin: 20px 0; border-radius: 5px; }
//             .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
//           </style>
//         </head>
//         <body>
//           <div class="container">
//             <div class="header">
//               <h1>Welcome to FitBook Pro!</h1>
//               <h2>Affiliate Program</h2>
//             </div>
//             <div class="content">
//               <h3>Congratulations ${name}!</h3>
//               <p>Your email has been successfully verified and you are now part of the FitBook Pro Affiliate Program!</p>

//               <p>Your unique affiliate code is:</p>
//               <div class="affiliate-code">${affiliateCode}</div>

//               <p>You can now start sharing your affiliate link and earning commissions.</p>

//               <p><strong>Next Steps:</strong></p>
//               <ul>
//                 <li>Login to your affiliate dashboard</li>
//                 <li>Get your unique affiliate links</li>
//                 <li>Start sharing with your audience</li>
//                 <li>Track your earnings in real-time</li>
//               </ul>

//               <p>If you have any questions, please don't hesitate to contact our support team.</p>

//               <p>Best regards,<br>The FitBook Pro Team</p>
//             </div>
//             <div class="footer">
//               <p>&copy; ${new Date().getFullYear()} FitBook Pro. All rights reserved.</p>
//             </div>
//           </div>
//         </body>
//         </html>
//       `,
//     }

//     await transporter.sendMail(mailOptions)
//   } catch (error) {
//     throw new Error('Failed to send welcome email')
//   }
// }
// module.exports = { sendOTPEmail, sendWelcomeEmail }
