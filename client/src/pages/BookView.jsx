// import { useEffect, useState, useRef } from 'react';
// import { supabase } from '../utils/supabaseClient';
// import { useParams, useNavigate } from 'react-router-dom';
// import ReactQuill from 'react-quill';
// import 'react-quill/dist/quill.snow.css';
// import DashboardNavbar from '../components/DashboardNavbar'; // ✅ Add this import
// import Footer from '../components/Footer';

// export default function BookView() {
//   const { id } = useParams();
//   const [book, setBook] = useState(null);
//   const [title, setTitle] = useState('');
//   const [content, setContent] = useState('');
//   const [editing, setEditing] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState('');
//   const [user, setUser] = useState(null); // ✅ Track current user
//   const navigate = useNavigate();
//   const quillRef = useRef(null);

//   useEffect(() => {
//     // Get current user
//     supabase.auth.getUser().then(({ data: { user } }) => {
//       if (!user) navigate('/auth');
//       else setUser(user);
//     });
//   }, []);

//   useEffect(() => {
//     if (id) {
//       const fetchBook = async () => {
//         const { data, error } = await supabase
//           .from('books')
//           .select('*')
//           .eq('id', id)
//           .single();

//         if (error || !data) {
//           console.error('Error loading book:', error);
//           navigate('/');
//         } else {
//           setBook(data);
//           setTitle(data.title || '');
//           setContent(data.content || '');
//         }
//       };

//       fetchBook();
//     }
//   }, [id, navigate]);

//   const handleSave = async () => {
//     setSaving(true);
//     setError('');

//     const { error: updateError } = await supabase
//       .from('books')
//       .update({ title, content })
//       .eq('id', id);

//     setSaving(false);

//     if (updateError) {
//       console.error('Error saving book:', updateError);
//       setError('Failed to save book.');
//     } else {
//       setBook(prev => ({ ...prev, title, content }));
//       setEditing(false);
//     }
//   };

//   if (!book) return <p className="text-center mt-10">Loading book...</p>;

//   return (
//     <>
//       {/* ✅ Navbar for logged-in users */}
//       <DashboardNavbar user={user} />

//       <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md mt-6">
//         {editing ? (
//           <>
//             <input
//               type="text"
//               value={title}
//               onChange={e => setTitle(e.target.value)}
//               className="w-full text-3xl font-bold mb-4 p-2 border border-gray-300 rounded"
//               placeholder="Edit book title"
//             />

//             <ReactQuill
//               ref={quillRef}
//               value={content}
//               onChange={setContent}
//               theme="snow"
//               style={{ minHeight: '400px', marginBottom: '1rem' }}
//             />

//             {error && <p className="text-red-600 mb-4">{error}</p>}

//             <div className="flex gap-4 justify-center">
//               <button
//                 onClick={handleSave}
//                 disabled={saving}
//                 className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
//               >
//                 {saving ? 'Saving...' : 'Save Changes'}
//               </button>
//               <button
//                 onClick={() => {
//                   setTitle(book.title);
//                   setContent(book.content);
//                   setEditing(false);
//                   setError('');
//                 }}
//                 className="px-4 py-2 bg-gray-400 text-white rounded"
//               >
//                 Cancel
//               </button>
//             </div>
//           </>
//         ) : (
//           <>
//             <h1 className="text-3xl font-bold mb-6 text-center">{book.title}</h1>

//             {book.cover && (
//               <div className="flex flex-col items-center mb-6">
//                 <img
//                   src={book.cover}
//                   alt="Book Cover"
//                   className="w-64 h-auto rounded shadow"
//                 />
//                 <button
//                   onClick={() => {
//                     const link = document.createElement('a');
//                     link.href = book.cover;
//                     link.download = `${book.title.replace(/\s+/g, '_')}_cover.jpg`;
//                     document.body.appendChild(link);
//                     link.click();
//                     document.body.removeChild(link);
//                   }}
//                   className="mt-3 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
//                 >
//                   Download Cover
//                 </button>
//               </div>
//             )}

//             <div
//               className="prose max-w-none text-gray-800 leading-relaxed"
//               dangerouslySetInnerHTML={{ __html: content }}
//             />

//             <div className="flex justify-end gap-4 mt-6">
//               <button
//                 onClick={() => setEditing(true)}
//                 className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//               >
//                 Edit Book
//               </button>
//             </div>
//           </>
//         )}

//         {book.pages && (
//           <p className="mt-6 text-sm text-gray-500 text-right">~ {book.pages} pages</p>
//         )}
//         {book.chapters && (
//           <p className="text-sm text-gray-500 text-right">Chapters: {book.chapters}</p>
//         )}
//       </div>
//       <Footer />
//     </>
//   );
// }

import { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import axios from '../utils/axios'
import DashboardNavbar from '../components/DashboardNavbar'
import Footer from '../components/Footer'

export default function BookView() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState(null)
  const navigate = useNavigate()
  const quillRef = useRef(null)

  // Authentication check
  useEffect(() => {
    const checkAuth = async () => {
      try {
        console.log('🔐 BookView: Checking authentication...')
        const response = await axios.get('/api/auth/me')
        console.log('🔐 BookView: Auth response:', response.data)

        if (response.data.authenticated && response.data.user) {
          console.log('✅ BookView: User authenticated')
          setUser(response.data.user)
        } else {
          console.log(
            '❌ BookView: User not authenticated, redirecting to login'
          )
          navigate('/auth')
        }
      } catch (error) {
        console.error('💥 BookView: Auth check failed:', error)
        navigate('/auth')
      }
    }

    checkAuth()
  }, [navigate])

  // Fetch book data
  useEffect(() => {
    if (id) {
      const fetchBook = async () => {
        try {
          console.log('📚 BookView: Fetching book with ID:', id)
          const response = await axios.get(`/api/books/${id}`)
          console.log('📚 BookView: Book response:', response.data)

          if (response.data.success && response.data.book) {
            setBook(response.data.book)
            setTitle(response.data.book.title || '')
            setContent(response.data.book.content || '')
          } else {
            console.error('❌ BookView: Book not found')
            navigate('/dashboard')
          }
        } catch (error) {
          console.error('💥 BookView: Error loading book:', error)
          if (error.response?.status === 404) {
            setError('Book not found')
          } else {
            setError('Failed to load book')
          }
          navigate('/dashboard')
        }
      }

      fetchBook()
    }
  }, [id, navigate])

  const handleSave = async () => {
    if (!id) return

    setSaving(true)
    setError('')

    try {
      console.log('💾 BookView: Saving book updates...')
      const response = await axios.put(`/api/books/${id}`, {
        title,
        content,
      })

      if (response.data.success) {
        console.log('✅ BookView: Book updated successfully')
        setBook((prev) => (prev ? { ...prev, title, content } : null))
        setEditing(false)
      } else {
        throw new Error(response.data.error || 'Failed to save book')
      }
    } catch (error) {
      console.error('❌ BookView: Error saving book:', error)
      setError(error.response?.data?.error || 'Failed to save book.')
    } finally {
      setSaving(false)
    }
  }

  const handleDownloadCover = () => {
    if (!book?.cover) return

    const link = document.createElement('a')
    link.href = book.cover
    link.download = `${book.title.replace(/\s+/g, '_')}_cover.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDownloadPDF = async () => {
    if (!id) return

    try {
      console.log('📥 BookView: Downloading PDF...')
      const response = await axios.get(`/api/books/download/${id}`, {
        responseType: 'blob',
      })

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.download = `${book?.title || 'book'}.pdf`
      document.body.appendChild(link)
      link.click()

      // Cleanup
      window.URL.revokeObjectURL(url)
      document.body.removeChild(link)
    } catch (error) {
      console.error('❌ BookView: Error downloading PDF:', error)
      setError('Failed to download PDF')
    }
  }

  const handleDeleteBook = async () => {
    if (
      !id ||
      !window.confirm(
        'Are you sure you want to delete this book? This action cannot be undone.'
      )
    ) {
      return
    }

    try {
      console.log('🗑️ BookView: Deleting book...')
      const response = await axios.delete(`/api/books/${id}`)

      if (response.data.success) {
        console.log('✅ BookView: Book deleted successfully')
        navigate('/dashboard')
      } else {
        throw new Error(response.data.error || 'Failed to delete book')
      }
    } catch (error) {
      console.error('❌ BookView: Error deleting book:', error)
      setError(error.response?.data?.error || 'Failed to delete book.')
    }
  }

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout')
      navigate('/auth')
    } catch (error) {
      console.error('Logout error:', error)
      navigate('/auth')
    }
  }

  if (!book) {
    return (
      <>
        <DashboardNavbar user={user} onLogout={handleLogout} />
        <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
          <div className='text-center'>
            <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto'></div>
            <p className='mt-4 text-gray-600'>Loading book...</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <DashboardNavbar user={user} onLogout={handleLogout} />
      <div className='flex gap-3 pt-2'>
        <button
          onClick={handleDownloadPDF}
          className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition'
        >
          Download PDF
        </button>
        <button
          onClick={() => setEditing(true)}
          className='px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition'
        >
          Edit Book
        </button>
        <button
          onClick={handleDeleteBook}
          className='px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition'
        >
          Delete
        </button>
      </div>
      <div className='max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md mt-6'>
        {error && (
          <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded'>
            {error}
          </div>
        )}

        {editing ? (
          <>
            <input
              type='text'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className='w-full text-3xl font-bold mb-4 p-2 border border-gray-300 rounded'
              placeholder='Edit book title'
            />

            <ReactQuill
              ref={quillRef}
              value={content}
              onChange={setContent}
              theme='snow'
              style={{ minHeight: '400px', marginBottom: '1rem' }}
            />

            <div className='flex gap-4 justify-center mt-6'>
              <button
                onClick={handleSave}
                disabled={saving}
                className='px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition'
              >
                {saving ? (
                  <span className='flex items-center'>
                    <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2'></div>
                    Saving...
                  </span>
                ) : (
                  'Save Changes'
                )}
              </button>
              <button
                onClick={() => {
                  setTitle(book.title)
                  setContent(book.content)
                  setEditing(false)
                  setError('')
                }}
                className='px-6 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition'
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 className='text-3xl font-bold mb-6 text-center text-gray-800'>
              {book.title}
            </h1>

            {book.author && (
              <p className='text-center text-gray-600 mb-6 text-lg'>
                by {book.author}
              </p>
            )}

            {book.cover && (
              <div className='flex flex-col items-center mb-8'>
                <img
                  src={book.cover}
                  alt='Book Cover'
                  className='w-64 h-auto rounded-lg shadow-lg'
                />
                <button
                  onClick={handleDownloadCover}
                  className='mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition'
                >
                  Download Cover
                </button>
              </div>
            )}

            <div
              className='prose max-w-none text-gray-800 leading-relaxed'
              dangerouslySetInnerHTML={{ __html: content }}
            />

            <div className='flex justify-between items-center mt-8 pt-6 border-t border-gray-200'>
              <div className='text-sm text-gray-500'>
                {book.pages && <p>~ {book.pages} pages</p>}
                {book.chapters && <p>Chapters: {book.chapters}</p>}
                {book.file_size && (
                  <p>
                    File size: {(book.file_size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                )}
                <p>Created: {new Date(book.created_at).toLocaleDateString()}</p>
              </div>

              <div className='flex gap-3'>
                <button
                  onClick={handleDownloadPDF}
                  className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition'
                >
                  Download PDF
                </button>
                <button
                  onClick={() => setEditing(true)}
                  className='px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition'
                >
                  Edit Book
                </button>
                <button
                  onClick={handleDeleteBook}
                  className='px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition'
                >
                  Delete
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  )
}
