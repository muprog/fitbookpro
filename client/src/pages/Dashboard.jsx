// import { useEffect, useState } from 'react'
// import { supabase } from '../utils/supabaseClient'
// import { useNavigate } from 'react-router-dom'
// import html2pdf from 'html2pdf.js'
// import DashboardNavbar from '../components/DashboardNavbar'
// import Footer from '../components/Footer'

// export default function Dashboard() {
//   const [user, setUser] = useState(null)
//   const [books, setBooks] = useState([])
//   const navigate = useNavigate()

//   useEffect(() => {
//     supabase.auth.getUser().then(({ data: { user } }) => {
//       if (!user) navigate('/auth')
//       else setUser(user)
//     })
//   }, [])

//   useEffect(() => {
//     if (user) fetchBooks()
//   }, [user])

//   const fetchBooks = async () => {
//     const { data, error } = await supabase
//       .from('books')
//       .select('*')
//       .eq('user_id', user.id)
//       .order('created_at', { ascending: false })

//     if (!error) setBooks(data)
//   }

//   const handleLogout = async () => {
//     await supabase.auth.signOut()
//     navigate('/auth')
//   }

//   const handleDownloadPDF = (book) => {
//     const element = document.createElement('div')
//     element.innerHTML = `
//       <h1 style="text-align:center;">${book.title}</h1>
//       ${book.content}
//     `

//     html2pdf()
//       .set({
//         margin: 0.5,
//         filename: `${book.title.replace(/\s+/g, '_')}.pdf`,
//         image: { type: 'jpeg', quality: 0.98 },
//         html2canvas: { scale: 2 },
//         jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
//       })
//       .from(element)
//       .save()
//   }

//   return (
//     <>
//       <DashboardNavbar user={user} />

//       <main className='p-8 max-w-5xl mx-auto'>
//         <div className='flex justify-between items-center mb-6'>
//           <h1 className='text-2xl font-bold text-gray-800'>
//             Welcome, {user?.email}
//           </h1>
//           <button
//             onClick={handleLogout}
//             className='px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition'
//           >
//             Logout
//           </button>
//         </div>

//         <div className='flex flex-wrap gap-4 mb-6'>
//           <button
//             onClick={() => navigate('/create')}
//             className='px-5 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition'
//           >
//             + Create New Book
//           </button>

//           <a
//             href='https://kdp.amazon.com/'
//             target='_blank'
//             rel='noopener noreferrer'
//             className='flex items-center gap-2 px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition'
//           >
//             <img
//               src='https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'
//               alt='Amazon'
//               className='h-5'
//             />
//             Sell on Amazon
//           </a>

//           <a
//             href='https://dgpick.com/sell'
//             target='_blank'
//             rel='noopener noreferrer'
//             className='flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition'
//           >
//             <svg
//               xmlns='http://www.w3.org/2000/svg'
//               fill='white'
//               viewBox='0 0 24 24'
//               className='h-5 w-5'
//             >
//               <path d='M3 4a1 1 0 0 1 1-1h2a1 1 0 0 1 .95.68L7.382 5H21a1 1 0 0 1 .95 1.316l-2.5 8A1 1 0 0 1 18.5 15H8.118l-.447 1.342A1 1 0 0 1 6.7 17H4a1 1 0 1 1 0-2h1.382l2.6-7.758L6.618 5H4a1 1 0 0 1-1-1Z' />
//               <circle cx='6' cy='20' r='2' />
//               <circle cx='18' cy='20' r='2' />
//             </svg>
//             Sell on DGPick
//           </a>
//         </div>

//         {books.length === 0 ? (
//           <p className='text-gray-600'>You haven’t created any books yet.</p>
//         ) : (
//           <ul className='space-y-4'>
//             {books.map((book) => (
//               <li
//                 key={book.id}
//                 className='p-5 border border-gray-200 rounded-xl shadow bg-white'
//               >
//                 <h2 className='text-lg font-semibold text-gray-900'>
//                   {book.title}
//                 </h2>
//                 <p className='text-sm text-gray-500'>{book.pages || 0} pages</p>

//                 <div className='flex gap-6 mt-3'>
//                   <button
//                     onClick={() => navigate(`/book/${book.id}`)}
//                     className='text-indigo-600 hover:underline'
//                   >
//                     View Book
//                   </button>
//                   <button
//                     onClick={() => handleDownloadPDF(book)}
//                     className='text-green-600 hover:underline'
//                   >
//                     Download PDF
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </main>

//       <Footer />
//     </>
//   )
// }

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import html2pdf from 'html2pdf.js'
import DashboardNavbar from '../components/DashboardNavbar'
import Footer from '../components/Footer'
import axios from '../utils/axios' // Your axios instance

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await axios.get('/api/auth/me')
      if (response.data.authenticated) {
        setUser(response.data.user)
        fetchBooks(response.data.user.id)
      } else {
        navigate('/auth')
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      navigate('/auth')
    } finally {
      setLoading(false)
    }
  }

  const fetchBooks = async (userId) => {
    try {
      const response = await axios.get(`/api/books?userId=${userId}`)
      setBooks(response.data.books)
    } catch (error) {
      console.error('Failed to fetch books:', error)
    }
  }

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout')
      navigate('/auth')
    } catch (error) {
      console.error('Logout failed:', error)
      navigate('/auth')
    }
  }

  const handleDownloadPDF = async (book) => {
    try {
      // Option A: Use server-side generation (preferred for large books)
      const response = await axios.get(`/api/books/download/${book._id}`, {
        responseType: 'blob',
      })

      // Download the blob as PDF
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.download = `${book.title}.pdf`
      link.click()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Download failed:', err)
      alert('Failed to download PDF')
    }
  }

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <div className='text-lg'>Loading...</div>
      </div>
    )
  }

  return (
    <>
      <DashboardNavbar user={user} onLogout={handleLogout} />

      <main className='p-8 max-w-5xl mx-auto'>
        <div className='flex justify-between items-center mb-6'>
          <h1 className='text-2xl font-bold text-gray-800'>
            Welcome, {user?.email}
          </h1>
          <button
            onClick={handleLogout}
            className='px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition'
          >
            Logout
          </button>
        </div>

        <div className='flex flex-wrap gap-4 mb-6'>
          <button
            onClick={() => navigate('/create')}
            className='px-5 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition'
          >
            + Create New Book
          </button>

          <a
            href='https://kdp.amazon.com/'
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-2 px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition'
          >
            <img
              src='https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'
              alt='Amazon'
              className='h-5'
            />
            Sell on Amazon
          </a>

          <a
            href='https://dgpick.com/sell'
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='white'
              viewBox='0 0 24 24'
              className='h-5 w-5'
            >
              <path d='M3 4a1 1 0 0 1 1-1h2a1 1 0 0 1 .95.68L7.382 5H21a1 1 0 0 1 .95 1.316l-2.5 8A1 1 0 0 1 18.5 15H8.118l-.447 1.342A1 1 0 0 1 6.7 17H4a1 1 0 1 1 0-2h1.382l2.6-7.758L6.618 5H4a1 1 0 0 1-1-1Z' />
              <circle cx='6' cy='20' r='2' />
              <circle cx='18' cy='20' r='2' />
            </svg>
            Sell on DGPick
          </a>
        </div>

        {books.length === 0 ? (
          <p className='text-gray-600'>You haven't created any books yet.</p>
        ) : (
          <ul className='space-y-4'>
            {books.map((book) => (
              <li
                key={book._id}
                className='p-5 border border-gray-200 rounded-xl shadow bg-white'
              >
                <h2 className='text-lg font-semibold text-gray-900'>
                  {book.title}
                </h2>
                <p className='text-sm text-gray-500'>{book.pages || 0} pages</p>

                <div className='flex gap-6 mt-3'>
                  <button
                    onClick={() => navigate(`/book/${book._id}`)}
                    className='text-indigo-600 hover:underline'
                  >
                    View Book
                  </button>
                  <button
                    onClick={() => handleDownloadPDF(book)}
                    className='text-green-600 hover:underline'
                  >
                    Download PDF
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <Footer />
    </>
  )
}
