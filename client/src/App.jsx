import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Editor from './pages/Editor'
import Pricing from './pages/Pricing'
import Login from './pages/Login'
import Register from './pages/Register'
import AuthPage from './pages/Auth'
import CreateBook from './pages/CreateBook'
import BookView from './pages/BookView'
import Affiliate from './pages/Affiliate'
import AffiliateSignup from './pages/Affiliate-signup'
import AffiliateLogin from './pages/affiliate-login'
import AffiliateDashboard from './pages/Affiliate-dashboard'
import Success from './pages/Success'
import CancelPayment from './pages/CancelPayment'
import About from './pages/About'
import Contact from './pages/Contact'
import HelpCenter from './pages/HelpCenter'
import TermsOfService from './pages/TermsOfService'
import PrivacyPolicy from './pages/PrivacyPolicy'
import PaypalCancel from './pages/PaypalCancel'
import PaypalSuccess from './pages/PaypalSuccess'
import axios from 'axios'
import VerifyOtpPage from './pages/verifyOtp'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import AffiliateOTPVerification from './pages/AffiliateOTPVerification'
import AffiliateForgotPassword from './pages/AffiliateForgotPassword'
import AffiliateResetPassword from './pages/AffiliateResetPassword'
import AffiliateAnalytics from './pages/AffiliateAnalytics'
import AffiliateSettings from './pages/AffiliateSetting'
export default function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/auth' element={<AuthPage />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/editor/:ebookId' element={<Editor />} />
        <Route path='/pricing' element={<Pricing />} />
        <Route path='/success' element={<Success />} />
        <Route path='/cancel' element={<CancelPayment />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/create' element={<CreateBook />} />
        <Route path='/book/:id' element={<BookView />} />
        <Route path='/affiliate' element={<Affiliate />} />
        <Route path='/affiliate-signup' element={<AffiliateSignup />} />
        <Route path='/affiliate-login' element={<AffiliateLogin />} />
        <Route path='/affiliate-dashboard' element={<AffiliateDashboard />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/help-center' element={<HelpCenter />} />
        <Route path='/terms-of-service' element={<TermsOfService />} />
        <Route path='/privacy-policy' element={<PrivacyPolicy />} />
        <Route path='/paypal/success' element={<PaypalSuccess />} />
        <Route path='/paypal/cancel' element={<PaypalCancel />} />
        {/* The following are pages added by me */}
        <Route path='/verify-otp' element={<VerifyOtpPage />} />
        <Route path='/forgot-password' element={<ForgotPasswordPage />} />
        <Route path='/reset-password' element={<ResetPasswordPage />} />
        <Route
          path='/affiliate-otp-verification'
          element={<AffiliateOTPVerification />}
        />
        <Route
          path='/affiliate-forgot-password'
          element={<AffiliateForgotPassword />}
        />
        <Route
          path='/affiliate-reset-password'
          element={<AffiliateResetPassword />}
        />
        <Route path='/affiliate-analytics' element={<AffiliateAnalytics />} />
        <Route path='/affiliate-settings' element={<AffiliateSettings />} />
      </Routes>
    </>
  )
}
