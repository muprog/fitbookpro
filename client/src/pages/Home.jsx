import { Link } from 'react-router-dom'
import Pricing from './Pricing'
import Affiliate from './Affiliate'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import FAQ from '../components/Faq'
import Video from '../components/video'
import Testimonials from '../components/Testimonials'
import LogoCarousel from '../components/LogoCarousel'

export default function Home() {
  return (
    <div className=''>
      <Navbar />
      <div className='min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6'>
        <Hero />
      </div>

      {/* Optional Hero Image or Illustration */}
      <Video />
      <section id='pricing' className='pricing-section py-20 bg-gray-50'>
        <Pricing isEmbedded />
      </section>
      <Testimonials />
      <FAQ />
      <LogoCarousel />
      <Footer />
    </div>
  )
}
