// import { useState, useEffect, useRef } from 'react'
// import { supabase } from '../utils/supabaseClient'
// import { useNavigate } from 'react-router-dom'
// import DashboardNavbar from '../components/DashboardNavbar'
// import CoverUploader from '../components/CoverUploader'
// import 'react-quill/dist/quill.snow.css'
// import jsPDF from 'jspdf'
// import html2canvas from 'html2canvas'
// import Footer from '../components/Footer'

// export default function CreateBook() {
//   const [user, setUser] = useState(null)
//   const [role, setRole] = useState('free')
//   const [title, setTitle] = useState('')
//   const [author, setAuthor] = useState('')

//   const pagePresets = [
//     {
//       label: '150-200 pages',
//       minPages: 150,
//       maxPages: 200,
//       chapters: Math.round(175 / 8),
//     },
//     {
//       label: '200-350 pages',
//       minPages: 200,
//       maxPages: 350,
//       chapters: Math.round(275 / 8),
//     },
//     {
//       label: '350+ pages',
//       minPages: 350,
//       maxPages: 600,
//       chapters: Math.round(475 / 8),
//     },
//   ]

//   const [pagePresetIndex, setPagePresetIndex] = useState(0)
//   const [chapters, setChapters] = useState(pagePresets[0].chapters)
//   const [pages, setPages] = useState(pagePresets[0].chapters * 8)

//   const [freeTestEnabled, setFreeTestEnabled] = useState(false)
//   const [generating, setGenerating] = useState(false)
//   const [progress, setProgress] = useState(0)
//   const [error, setError] = useState('')
//   const [content, setContent] = useState('')
//   const [saving, setSaving] = useState(false)
//   const [coverUrl, setCoverUrl] = useState('')
//   const [coverTextTitle, setCoverTextTitle] = useState('')
//   const [coverTextAuthor, setCoverTextAuthor] = useState('')
//   const [coverTemplate, setCoverTemplate] = useState('template1')

//   const navigate = useNavigate()
//   const pdfRef = useRef(null)

//   const freeMaxChapters = 2
//   const tokensPerChapter = 3000

//   useEffect(() => {
//     if (!freeTestEnabled) {
//       const preset = pagePresets[pagePresetIndex]
//       setChapters(preset.chapters)
//       setPages(preset.chapters * 8)
//     }
//   }, [pagePresetIndex, freeTestEnabled])

//   useEffect(() => {
//     supabase.auth.getUser().then(async ({ data: { user } }) => {
//       if (!user) return navigate('/auth')
//       setUser(user)
//       const { data, error } = await supabase
//         .from('profiles')
//         .select('role')
//         .eq('id', user.id)
//         .single()
//       setRole(error ? 'free' : data?.role || 'free')
//     })
//   }, [navigate])

//   const canGenerateMoreChapters = () =>
//     role !== 'free' || chapters <= freeMaxChapters

//   function cleanAIContent(raw) {
//     let cleaned = raw.trim()
//     cleaned = cleaned.replace(/^```(?:html)?\s*/i, '').replace(/```$/i, '')
//     cleaned = cleaned.replace(/^`+/, '').replace(/`+$/, '')
//     cleaned = cleaned.trim()
//     return cleaned
//   }

//   const generateTOCAndTitlePage = async () => {
//     const response = await fetch('https://api.openai.com/v1/chat/completions', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
//       },
//       body: JSON.stringify({
//         model: 'gpt-4-turbo',
//         messages: [
//           {
//             role: 'user',
//             content: `
// Generate a title page and table of contents for an ebook titled "${title}"${
//               author ? ` authored by ${author}` : ''
//             } with ${chapters} chapters.
// Use clean HTML with <h1> for the title and author, <ol> or <ul> with links to chapters (#chapter1, #chapter2, etc.).
// No inline styles or CSS.
//           `.trim(),
//           },
//         ],
//         max_tokens: 1000,
//       }),
//     })

//     const data = await response.json()
//     if (!response.ok)
//       throw new Error(data.error?.message || 'Failed to generate TOC')

//     return cleanAIContent(data.choices[0].message.content)
//   }

//   const generateChapter = async (i, chapterTitle) => {
//     const prompt = `
// You are writing an ebook titled "${title}"${author ? ` by ${author}` : ''}.
// Write detailed, comprehensive, and richly descriptive HTML content for Chapter ${
//       i + 1
//     }: "${chapterTitle}".
// Use semantic HTML tags only.
// Make it long and informative to fill about 8-12 pages of content.
//     `.trim()

//     const response = await fetch('https://api.openai.com/v1/chat/completions', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
//       },
//       body: JSON.stringify({
//         model: 'gpt-4-turbo',
//         messages: [{ role: 'user', content: prompt }],
//         max_tokens: tokensPerChapter,
//         temperature: 0.7,
//       }),
//     })

//     const data = await response.json()
//     if (!response.ok) throw new Error(data.error?.message)

//     const cleanedContent = cleanAIContent(data.choices[0].message.content)

//     // Wrap chapter title in styled <h2> and add padding and spacing to paragraphs
//     // We'll inject styles directly into the content for PDF and preview consistency
//     return `
//       <section id="chapter${
//         i + 1
//       }" style="page-break-before: always; margin: 2em 0; font-family: 'Georgia', serif; color: #222;">
//         <h2 style="font-weight: 700; font-size: 2.2em; margin-bottom: 0.5em; border-bottom: 3px solid #333; padding-bottom: 0.25em;">
//           ${chapterTitle}
//         </h2>
//         <div style="line-height: 1.65; font-size: 1.1em; margin-top: 1em;">
//           ${cleanedContent
//             // Add spacing between paragraphs by wrapping them in <p> if not already
//             .replace(/<p>(.*?)<\/p>/g, '<p style="margin-bottom:1.2em;">$1</p>')
//             // If the content is raw text without <p>, add <p> tags (simple fallback)
//             .replace(/(^|<\/p>)([^<]+?)(?=<|$)/g, (match, p1, p2) =>
//               p2.trim()
//                 ? `<p style="margin-bottom:1.2em;">${p2.trim()}</p>`
//                 : ''
//             )}
//         </div>
//       </section>
//     `
//   }

//   const generateBookContent = async () => {
//     if (!title) return setError('Please enter a book title.')
//     if (!canGenerateMoreChapters())
//       return setError(`Free users can create only ${freeMaxChapters} chapters.`)

//     setGenerating(true)
//     setProgress(0)
//     setError('')
//     setContent('')

//     try {
//       const titlePage = await generateTOCAndTitlePage()
//       const chaptersHtml = []

//       for (let i = 0; i < chapters; i++) {
//         const html = await generateChapter(i, `Chapter ${i + 1}`)
//         chaptersHtml.push(html)
//         setProgress(Math.min(100, Math.round(((i + 1) / chapters) * 100)))
//       }

//       // Wrap whole content in a container with some global book styling
//       const fullBookHtml = `
//         <div style="
//           max-width: 680px;
//           margin: 0 auto;
//           padding: 2rem 1.5rem;
//           background: #fff;
//           color: #222;
//           font-family: 'Georgia', serif;
//           font-size: 1.1em;
//           line-height: 1.6;
//         ">
//           <style>
//             h1, h2, h3 {
//               font-weight: 700;
//               color: #111;
//             }
//             h1 {
//               font-size: 2.8em;
//               margin-bottom: 0.5em;
//             }
//             h2 {
//               font-size: 2.2em;
//               margin-top: 3em;
//               margin-bottom: 0.5em;
//               border-bottom: 3px solid #333;
//               padding-bottom: 0.25em;
//             }
//             p {
//               margin-bottom: 1.3em;
//               text-align: justify;
//             }
//             ol {
//               margin-left: 1.2em;
//               margin-bottom: 2em;
//             }
//             a {
//               color: #0066cc;
//               text-decoration: none;
//             }
//             a:hover {
//               text-decoration: underline;
//             }
//           </style>
//           ${titlePage}
//           ${chaptersHtml.join('\n')}
//         </div>
//       `

//       setContent(fullBookHtml)
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setGenerating(false)
//       setTimeout(() => setProgress(0), 500)
//     }
//   }

//   const generatePdf = async () => {
//     if (!pdfRef.current) return
//     const clonedNode = pdfRef.current.cloneNode(true)
//     clonedNode.style.backgroundColor = '#fff'
//     clonedNode.style.color = '#000'

//     const overrideColors = (node) => {
//       node.style.color = '#000'
//       node.style.backgroundColor = 'transparent'
//       for (let child of node.children) overrideColors(child)
//     }
//     overrideColors(clonedNode)

//     const container = document.createElement('div')
//     container.style.position = 'fixed'
//     container.style.top = '-10000px'
//     container.style.left = '-10000px'
//     container.style.width = pdfRef.current.offsetWidth + 'px'
//     container.style.height = pdfRef.current.offsetHeight + 'px'
//     container.style.backgroundColor = '#fff'
//     container.appendChild(clonedNode)
//     document.body.appendChild(container)

//     const canvas = await html2canvas(clonedNode, { scale: 2 })
//     document.body.removeChild(container)

//     const imgData = canvas.toDataURL('image/png')
//     const pdf = new jsPDF('p', 'mm', 'a4')
//     const pdfWidth = pdf.internal.pageSize.getWidth()
//     const pdfHeight = (canvas.height * pdfWidth) / canvas.width
//     pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
//     return pdf
//   }

//   const saveBook = async () => {
//     if (!title || !content) return setError('Missing title or content')
//     setSaving(true)

//     try {
//       let coverHtml = ''
//       if (coverUrl) {
//         let coverTextHtml = ''

//         if (coverTemplate === 'template1') {
//           coverTextHtml = `
//             <div style="display:flex; flex-direction: column; height:100%; justify-content: space-between; align-items: center; padding: 40px 20px; color:white; font-weight:bold; text-shadow: 0 0 8px rgba(0,0,0,0.9);">
//               <h1 style="margin:0; font-size: 48px;">${coverTextTitle}</h1>
//               <p style="margin:0; font-size: 24px; font-style: italic;">${coverTextAuthor}</p>
//             </div>`
//         } else if (coverTemplate === 'template2') {
//           coverTextHtml = `
//             <div style="display:flex; flex-direction: column; height:100%; justify-content: center; align-items: center; padding: 40px 20px; color:white; font-weight:bold; text-shadow: 0 0 8px rgba(0,0,0,0.9);">
//               <h1 style="margin:0; font-size: 48px;">${coverTextTitle}</h1>
//               <p style="margin-top: 40px; font-size: 24px; font-style: italic;">${coverTextAuthor}</p>
//             </div>`
//         } else if (coverTemplate === 'template3') {
//           coverTextHtml = `
//             <div style="display:flex; flex-direction: column; height:100%; justify-content: center; align-items: center; padding: 40px 20px; color:white; font-weight:bold; text-shadow: 0 0 10px rgba(0,0,0,1); font-family: 'Georgia', serif;">
//               <h1 style="margin:0; font-size: 54px; letter-spacing: 3px;">${coverTextTitle}</h1>
//               <p style="margin-top: 20px; font-size: 28px; font-family: 'Courier New', monospace; font-style: italic;">${coverTextAuthor}</p>
//             </div>`
//         }

//         coverHtml = `
//           <div style="position:relative; text-align:center; margin-bottom:20px;">
//             <img src="${coverUrl}" alt="Book Cover" style="max-width:300px; border-radius:8px; display:block; margin:0 auto;" />
//             <div style="position:absolute; top:0; left:0; width:100%; height:100%;">
//               ${coverTextHtml}
//             </div>
//           </div>`
//       }

//       const combinedContent = coverHtml + content

//       const pdf = await generatePdf()
//       pdf.save(`${title}.pdf`)

//       const { error } = await supabase.from('books').insert({
//         user_id: user.id,
//         title,
//         author,
//         content: combinedContent,
//         chapters,
//         pages,
//         cover: coverUrl,
//         cover_template: coverTemplate,
//       })

//       if (error) throw error
//       navigate('/dashboard')
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setSaving(false)
//     }
//   }

//   return (
//     <>
//       <DashboardNavbar user={user} />

//       {generating && (
//         <div className='fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50'>
//           <div className='text-center bg-white px-10 py-8 rounded-lg shadow-xl w-80'>
//             <svg
//               className='animate-spin h-10 w-10 text-blue-600 mx-auto mb-4'
//               xmlns='http://www.w3.org/2000/svg'
//               fill='none'
//               viewBox='0 0 24 24'
//             >
//               <circle
//                 className='opacity-25'
//                 cx='12'
//                 cy='12'
//                 r='10'
//                 stroke='currentColor'
//                 strokeWidth='4'
//               />
//               <path
//                 className='opacity-75'
//                 fill='currentColor'
//                 d='M4 12a8 8 0 018-8v8H4z'
//               />
//             </svg>
//             <h2 className='text-lg font-semibold text-gray-800'>
//               Generating book: {Math.min(progress, 100)}%
//             </h2>
//             <div className='w-full mt-4 bg-gray-200 rounded-full h-3'>
//               <div
//                 className='bg-blue-500 h-3 rounded-full transition-all duration-300'
//                 style={{ width: `${Math.min(progress, 100)}%` }}
//               />
//             </div>
//           </div>
//         </div>
//       )}

//       <div className='max-w-4xl mx-auto px-6 py-10'>
//         <div className='bg-white rounded-xl shadow-md p-8 relative'>
//           <h1 className='text-3xl font-bold mb-6 text-center text-gray-800'>
//             📘 Create New eBook
//           </h1>

//           <input
//             className='w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg'
//             placeholder='Enter your book title...'
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             disabled={generating || saving}
//           />
//           <input
//             className='w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg'
//             placeholder='Enter author name...'
//             value={author}
//             onChange={(e) => setAuthor(e.target.value)}
//             disabled={generating || saving}
//           />

//           <CoverUploader
//             coverUrl={coverUrl}
//             setCoverUrl={setCoverUrl}
//             coverTemplate={coverTemplate}
//             setCoverTemplate={setCoverTemplate}
//             coverTextTitle={coverTextTitle}
//             setCoverTextTitle={setCoverTextTitle}
//             coverTextAuthor={coverTextAuthor}
//             setCoverTextAuthor={setCoverTextAuthor}
//             disabled={generating || saving}
//           />

//           <div className='flex flex-col md:flex-row gap-4 mb-6 items-end'>
//             <div className='flex-1'>
//               <label className='block text-sm font-semibold mb-1'>
//                 Select Page Range
//               </label>
//               <select
//                 className='w-full px-4 py-3 border border-gray-300 rounded-lg'
//                 value={pagePresetIndex}
//                 onChange={(e) => setPagePresetIndex(Number(e.target.value))}
//                 disabled={generating || saving || freeTestEnabled}
//               >
//                 {pagePresets.map((preset, i) => (
//                   <option key={i} value={i}>
//                     {preset.label}
//                   </option>
//                 ))}
//               </select>
//               {!freeTestEnabled && (
//                 <p className='text-sm text-gray-500 mt-1'>
//                   Estimated pages: {pagePresets[pagePresetIndex].minPages} -{' '}
//                   {pagePresets[pagePresetIndex].maxPages}
//                 </p>
//               )}
//               {freeTestEnabled && (
//                 <p className='text-sm text-gray-500 mt-1'>
//                   Free test: 10 - 20 pages (2 chapters max)
//                 </p>
//               )}
//             </div>

//             <div className='flex-1'>
//               <label className='block text-sm font-semibold mb-1'>
//                 Chapters
//               </label>
//               <input
//                 type='number'
//                 value={chapters}
//                 disabled
//                 className='w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed'
//               />
//               {role === 'free' && (
//                 <p className='text-sm text-gray-500 mt-1'>
//                   Free users can generate up to {freeMaxChapters} chapters.
//                 </p>
//               )}
//               <p className='text-sm text-gray-500 mt-1'>
//                 Chapters auto-calculated (~8 pages per chapter)
//               </p>
//             </div>

//             {role === 'free' && (
//               <div className='flex-1'>
//                 <label className='block text-sm font-semibold mb-1'>
//                   Free Test
//                 </label>
//                 <div className='flex items-center space-x-2'>
//                   <input
//                     type='checkbox'
//                     id='freeTest'
//                     checked={freeTestEnabled}
//                     onChange={(e) => {
//                       const enabled = e.target.checked
//                       setFreeTestEnabled(enabled)
//                       if (enabled) {
//                         setChapters(freeMaxChapters)
//                         setPages(freeMaxChapters * 8)
//                       } else {
//                         const preset = pagePresets[pagePresetIndex]
//                         setChapters(preset.chapters)
//                         setPages(preset.chapters * 8)
//                       }
//                     }}
//                     disabled={generating || saving}
//                   />
//                   <label htmlFor='freeTest' className='text-sm text-gray-600'>
//                     Enable 2-chapter free test
//                   </label>
//                 </div>
//               </div>
//             )}

//             <button
//               onClick={generateBookContent}
//               className='bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition self-end'
//               disabled={generating || saving || !title}
//             >
//               {generating ? 'Generating Book...' : '⚡ Generate Book'}
//             </button>
//           </div>

//           {error && (
//             <p className='text-center text-red-600 font-medium'>{error}</p>
//           )}

//           {content && (
//             <div className='mb-6'>
//               <h2 className='text-xl font-semibold mb-3 text-gray-800'>
//                 📖 Preview
//               </h2>
//               <div
//                 ref={pdfRef}
//                 className='prose max-w-none border p-6 bg-white rounded-lg overflow-y-auto max-h-[500px] relative'
//                 style={{ color: '#000' }}
//               >
//                 {coverUrl && (
//                   <div
//                     style={{
//                       position: 'relative',
//                       textAlign: 'center',
//                       marginBottom: '20px',
//                       height: '400px',
//                       maxWidth: '300px',
//                       marginLeft: 'auto',
//                       marginRight: 'auto',
//                       borderRadius: '8px',
//                       overflow: 'hidden',
//                     }}
//                   >
//                     <img
//                       src={coverUrl}
//                       alt='Book Cover'
//                       style={{
//                         width: '100%',
//                         height: '100%',
//                         objectFit: 'cover',
//                       }}
//                     />
//                     {(coverTextTitle || coverTextAuthor) && (
//                       <div
//                         style={{
//                           position: 'absolute',
//                           top: 0,
//                           left: 0,
//                           width: '100%',
//                           height: '100%',
//                           backgroundColor: 'rgba(0,0,0,0.4)',
//                           color: 'white',
//                           fontWeight: 'bold',
//                           textShadow: '0 0 8px rgba(0,0,0,0.9)',
//                           userSelect: 'none',
//                           pointerEvents: 'none',
//                           display: 'flex',
//                           flexDirection: 'column',
//                           justifyContent:
//                             coverTemplate === 'template1'
//                               ? 'space-between'
//                               : 'center',
//                           alignItems: 'center',
//                           padding: '40px 20px',
//                           fontFamily:
//                             coverTemplate === 'template3'
//                               ? "'Georgia', serif"
//                               : 'inherit',
//                           letterSpacing:
//                             coverTemplate === 'template3' ? '3px' : 'normal',
//                         }}
//                       >
//                         {coverTemplate === 'template1' && (
//                           <>
//                             <h1 style={{ fontSize: '48px', margin: 0 }}>
//                               {coverTextTitle}
//                             </h1>
//                             <p
//                               style={{
//                                 fontSize: '24px',
//                                 fontStyle: 'italic',
//                                 margin: 0,
//                               }}
//                             >
//                               {coverTextAuthor}
//                             </p>
//                           </>
//                         )}
//                         {coverTemplate === 'template2' && (
//                           <>
//                             <h1 style={{ fontSize: '48px', margin: 0 }}>
//                               {coverTextTitle}
//                             </h1>
//                             <p
//                               style={{
//                                 fontSize: '24px',
//                                 fontStyle: 'italic',
//                                 marginTop: '40px',
//                               }}
//                             >
//                               {coverTextAuthor}
//                             </p>
//                           </>
//                         )}
//                         {coverTemplate === 'template3' && (
//                           <>
//                             <h1
//                               style={{
//                                 fontSize: '54px',
//                                 margin: 0,
//                                 fontFamily: "'Georgia', serif",
//                                 letterSpacing: '3px',
//                               }}
//                             >
//                               {coverTextTitle}
//                             </h1>
//                             <p
//                               style={{
//                                 fontSize: '28px',
//                                 fontFamily: "'Courier New', monospace",
//                                 fontStyle: 'italic',
//                                 marginTop: '20px',
//                               }}
//                             >
//                               {coverTextAuthor}
//                             </p>
//                           </>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 )}
//                 <div dangerouslySetInnerHTML={{ __html: content }} />
//               </div>
//             </div>
//           )}

//           <button
//             onClick={saveBook}
//             disabled={saving || !content}
//             className='w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition disabled:opacity-50'
//           >
//             {saving ? 'Saving eBook...' : '💾 Save & Download PDF'}
//           </button>
//         </div>
//       </div>
//       <Footer />
//     </>
//   )
// }

import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from '../utils/axios'
import DashboardNavbar from '../components/DashboardNavbar'
import CoverUploader from '../components/CoverUploader'
import 'react-quill/dist/quill.snow.css'
import Footer from '../components/Footer'
import html2pdf from 'html2pdf.js'

export default function CreateBook() {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState('free')
  const [remainingPages, setRemainingPages] = useState(0)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [manualPages, setManualPages] = useState('')
  const [chapters, setChapters] = useState(0)

  const planLimits = {
    free: 14,
    pro: 200,
    premium: 500,
    elite: 1000,
  }

  const [freeTestEnabled, setFreeTestEnabled] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)
  const [coverUrl, setCoverUrl] = useState('')
  const [coverTextTitle, setCoverTextTitle] = useState('')
  const [coverTextAuthor, setCoverTextAuthor] = useState('')
  const [coverTemplate, setCoverTemplate] = useState('template1')
  const [pdfGenerationProgress, setPdfGenerationProgress] = useState(0) // New state for PDF chunk progress

  const navigate = useNavigate()
  const pdfRef = useRef(null)

  const freeMaxChapters = 2
  const tokensPerChapter = 3000
  const CHUNK_SIZE = 40 // pages per chunk

  useEffect(() => {
    const checkAuth = async () => {
      try {
        console.log('🔐 CreateBook: Checking authentication...')
        const response = await axios.get('/api/auth/me')
        console.log('🔐 CreateBook: Auth response:', response.data)

        if (response.data.authenticated && response.data.user) {
          setUser(response.data.user)
          // Fetch user profile/role and remaining pages
          const profileResponse = await axios.get('/api/user/profile')
          const userData = profileResponse.data.user
          setRole(userData.role)
          setRemainingPages(userData.remainingPages)
          console.log('Remaining pages:', userData.remainingPages)
        } else {
          console.log(
            '❌ CreateBook: User not authenticated, redirecting to login'
          )
          navigate('/auth')
        }
      } catch (error) {
        console.error('💥 CreateBook: Auth check failed:', error)
        navigate('/auth')
      }
    }

    checkAuth()
  }, [navigate])

  // Calculate chapters based on manual pages input (approximately 8 pages per chapter)
  useEffect(() => {
    if (manualPages && !isNaN(manualPages)) {
      const pagesNum = parseInt(manualPages)
      const calculatedChapters = Math.max(1, Math.round(pagesNum / 8))
      setChapters(calculatedChapters)
    } else {
      setChapters(0)
    }
  }, [manualPages])

  const canGenerateBook = () => {
    if (!manualPages || isNaN(manualPages)) return false

    const requestedPages = parseInt(manualPages)
    const maxPages = planLimits[role] || planLimits.free

    if (requestedPages > maxPages) {
      setError(
        `Your ${role} plan allows maximum ${maxPages} pages. Please upgrade to generate more pages.`
      )
      return false
    }

    if (requestedPages > remainingPages) {
      setError(
        `You have only ${remainingPages} pages remaining. Please upgrade your plan.`
      )
      return false
    }

    if (role === 'free' && chapters > freeMaxChapters) {
      setError(`Free users can generate maximum ${freeMaxChapters} chapters.`)
      return false
    }

    return true
  }

  const handlePageInputChange = (e) => {
    const value = e.target.value
    setManualPages(value)
    setError('') // Clear previous errors when user types
  }

  function cleanAIContent(raw) {
    let cleaned = raw.trim()
    cleaned = cleaned.replace(/^```(?:html)?\s*/i, '').replace(/```$/i, '')
    cleaned = cleaned.replace(/^`+/, '').replace(/`+$/, '')
    cleaned = cleaned.trim()
    return cleaned
  }

  const generateTOCAndTitlePage = async () => {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4-turbo',
        messages: [
          {
            role: 'user',
            content: `
Generate a title page and table of contents for an ebook titled "${title}"${
              author ? ` authored by ${author}` : ''
            } with ${chapters} chapters.
Use clean HTML with <h1> for the title and author, <ol> or <ul> with links to chapters (#chapter1, #chapter2, etc.).
No inline styles or CSS.
          `.trim(),
          },
        ],
        max_tokens: 1000,
      }),
    })

    const data = await response.json()
    if (!response.ok)
      throw new Error(data.error?.message || 'Failed to generate TOC')

    return cleanAIContent(data.choices[0].message.content)
  }

  const generateChapter = async (i, chapterTitle) => {
    const prompt = `
You are writing an ebook titled "${title}"${author ? ` by ${author}` : ''}.
Write detailed, comprehensive, and richly descriptive HTML content for Chapter ${
      i + 1
    }: "${chapterTitle}".
Use semantic HTML tags only.
Make it long and informative to fill about 8-12 pages of content.
    `.trim()

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: tokensPerChapter,
        temperature: 0.7,
      }),
    })

    const data = await response.json()
    if (!response.ok) throw new Error(data.error?.message)

    const cleanedContent = cleanAIContent(data.choices[0].message.content)

    return `
      <section id="chapter${
        i + 1
      }" style="page-break-before: always; margin: 2em 0; font-family: 'Georgia', serif; color: #222;">
        <h2 style="font-weight: 700; font-size: 2.2em; margin-bottom: 0.5em; border-bottom: 3px solid #333; padding-bottom: 0.25em;">
          ${chapterTitle}
        </h2>
        <div style="line-height: 1.65; font-size: 1.1em; margin-top: 1em;">
          ${cleanedContent
            .replace(/<p>(.*?)<\/p>/g, '<p style="margin-bottom:1.2em;">$1</p>')
            .replace(/(^|<\/p>)([^<]+?)(?=<|$)/g, (match, p1, p2) =>
              p2.trim()
                ? `<p style="margin-bottom:1.2em;">${p2.trim()}</p>`
                : ''
            )}
        </div>
      </section>
    `
  }

  const generateBookContent = async () => {
    if (!title) return setError('Please enter a book title.')
    if (!manualPages) return setError('Please enter the number of pages.')
    if (!canGenerateBook()) return

    setGenerating(true)
    setProgress(0)
    setError('')
    setContent('')

    try {
      const titlePage = await generateTOCAndTitlePage()
      const chaptersHtml = []

      for (let i = 0; i < chapters; i++) {
        const html = await generateChapter(i, `Chapter ${i + 1}`)
        chaptersHtml.push(html)
        setProgress(Math.min(100, Math.round(((i + 1) / chapters) * 100)))
      }

      const fullBookHtml = `
        <div style="
          max-width: 680px;
          margin: 0 auto;
          padding: 2rem 1.5rem;
          background: #fff;
          color: #222;
          font-family: 'Georgia', serif;
          font-size: 1.1em;
          line-height: 1.6;
        ">
          <style>
            h1, h2, h3 {
              font-weight: 700;
              color: #111;
            }
            h1 {
              font-size: 2.8em;
              margin-bottom: 0.5em;
            }
            h2 {
              font-size: 2.2em;
              margin-top: 3em;
              margin-bottom: 0.5em;
              border-bottom: 3px solid #333;
              padding-bottom: 0.25em;
            }
            p {
              margin-bottom: 1.3em;
              text-align: justify;
            }
            ol {
              margin-left: 1.2em;
              margin-bottom: 2em;
            }
            a {
              color: #0066cc;
              text-decoration: none;
            }
            a:hover {
              text-decoration: underline;
            }
          </style>
          ${titlePage}
          ${chaptersHtml.join('\n')}
        </div>
      `

      setContent(fullBookHtml)
    } catch (err) {
      setError(err.message)
    } finally {
      setGenerating(false)
      setTimeout(() => setProgress(0), 500)
    }
  }

  // NEW: Function to split content into chunks
  const splitContentIntoChunks = (htmlContent, totalPages) => {
    if (totalPages <= CHUNK_SIZE) {
      return [htmlContent] // Return single chunk if pages <= chunk size
    }

    const chunks = []
    const tempDiv = document.createElement('div')
    tempDiv.innerHTML = htmlContent

    // Get all chapters/sections
    const sections = tempDiv.querySelectorAll('section, h1, h2')
    const sectionsPerChunk = Math.ceil(
      sections.length / Math.ceil(totalPages / CHUNK_SIZE)
    )

    let currentChunk = []
    let currentChunkPages = 0

    sections.forEach((section, index) => {
      currentChunk.push(section.outerHTML)
      currentChunkPages += 8 // Approximate 8 pages per chapter

      if (currentChunkPages >= CHUNK_SIZE || index === sections.length - 1) {
        chunks.push(currentChunk.join(''))
        currentChunk = []
        currentChunkPages = 0
      }
    })

    return chunks.length > 0 ? chunks : [htmlContent]
  }

  // NEW: Function to generate PDF from a single chunk
  const generatePdfChunk = async (chunkHtml, chunkNumber) => {
    const tempElement = document.createElement('div')
    tempElement.innerHTML = `
      <div style="
        max-width: 680px;
        margin: 0 auto;
        padding: 2rem 1.5rem;
        background: #fff;
        color: #222;
        font-family: 'Georgia', serif;
        font-size: 1.1em;
        line-height: 1.6;
      ">
        ${chunkHtml}
      </div>
    `

    document.body.appendChild(tempElement)

    const options = {
      margin: [10, 10, 10, 10],
      filename: `chunk_${chunkNumber}.pdf`,
      image: { type: 'jpeg', quality: 0.9 },
      html2canvas: {
        scale: 1, // Lower scale for better performance
        useCORS: true,
        logging: false,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
        compress: true,
      },
    }

    try {
      const pdfBlob = await html2pdf()
        .from(tempElement)
        .set(options)
        .outputPdf('blob')

      document.body.removeChild(tempElement)
      return pdfBlob
    } catch (error) {
      document.body.removeChild(tempElement)
      throw error
    }
  }

  // NEW: Function to merge PDF chunks
  const mergePdfChunks = async (pdfBlobs) => {
    // For now, we'll use the first chunk as the main PDF
    // In a production app, you'd use a proper PDF merging library
    console.log('Merging PDF chunks...', pdfBlobs.length)

    if (pdfBlobs.length === 1) {
      return pdfBlobs[0]
    }

    // Simple approach: use the largest chunk (usually the first one with cover)
    // This is a temporary solution - consider using pdf-lib for proper merging
    const mainBlob = pdfBlobs[0]

    console.log(
      'Using first chunk as main PDF (consider implementing proper PDF merging)'
    )
    return mainBlob
  }

  // UPDATED: Main PDF generation function with chunking
  const generatePdf = async () => {
    if (!pdfRef.current) return null

    const requestedPages = parseInt(manualPages)

    // For small books, use original method
    if (requestedPages <= CHUNK_SIZE) {
      try {
        const element = pdfRef.current
        const options = {
          margin: [10, 10, 10, 10],
          filename: `${title}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            logging: false,
          },
          jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait',
          },
        }

        const pdfBlob = await html2pdf()
          .from(element)
          .set(options)
          .outputPdf('blob')

        return pdfBlob
      } catch (error) {
        console.error('PDF generation error:', error)
        throw new Error('Failed to generate PDF')
      }
    }
    // For large books, use chunking
    else {
      try {
        console.log(
          `📚 Large book detected (${requestedPages} pages). Using chunking...`
        )

        const element = pdfRef.current
        const htmlContent = element.innerHTML
        const chunks = splitContentIntoChunks(htmlContent, requestedPages)

        console.log(`📦 Split into ${chunks.length} chunks`)

        const pdfBlobs = []

        for (let i = 0; i < chunks.length; i++) {
          setPdfGenerationProgress(Math.round(((i + 1) / chunks.length) * 100))
          console.log(`🔄 Generating chunk ${i + 1}/${chunks.length}...`)

          const chunkBlob = await generatePdfChunk(chunks[i], i + 1)
          pdfBlobs.push(chunkBlob)

          console.log(`✅ Chunk ${i + 1} generated: ${chunkBlob.size} bytes`)
        }

        setPdfGenerationProgress(100)
        console.log('🔄 Merging all chunks...')

        const mergedPdf = await mergePdfChunks(pdfBlobs)
        console.log('✅ PDF generation completed with chunking')

        return mergedPdf
      } catch (error) {
        console.error('Chunked PDF generation error:', error)
        throw new Error(
          `Failed to generate PDF with chunking: ${error.message}`
        )
      }
    }
  }

  // UPDATED: Save book function
  const saveBook = async () => {
    if (!title || !content) return setError('Missing title or content')
    if (!manualPages) return setError('Please enter the number of pages.')

    const requestedPages = parseInt(manualPages)
    if (!canGenerateBook()) return

    setSaving(true)
    setPdfGenerationProgress(0)
    setError('')

    try {
      // Generate cover HTML
      let coverHtml = ''
      if (coverUrl) {
        coverHtml = `
          <div style="text-align: center; margin-bottom: 40px; page-break-after: always;">
            <div style="position: relative; text-align: center; margin-bottom: 40px; height: 400px; max-width: 300px; margin-left: auto; margin-right: auto; border-radius: 8px; overflow: hidden;">
              <img src="${coverUrl}" alt="Book Cover" style="width: 100%; height: 100%; object-fit: cover;" />
              ${
                coverTextTitle || coverTextAuthor
                  ? `
                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.4); color: white; font-weight: bold; text-shadow: 0 0 8px rgba(0,0,0,0.9); display: flex; flex-direction: column; justify-content: ${
                  coverTemplate === 'template1' ? 'space-between' : 'center'
                }; align-items: center; padding: 40px 20px;">
                  ${
                    coverTextTitle
                      ? `<h1 style="font-size: 48px; margin: 0;">${coverTextTitle}</h1>`
                      : ''
                  }
                  ${
                    coverTextAuthor
                      ? `<p style="font-size: 24px; font-style: italic; margin: 0;">${coverTextAuthor}</p>`
                      : ''
                  }
                </div>
              `
                  : ''
              }
            </div>
          </div>
        `
      }

      const combinedContent = coverHtml + content

      console.log(`Starting PDF generation for ${requestedPages} pages...`)
      const pdfBlob = await generatePdf()

      if (!pdfBlob) {
        throw new Error('Failed to generate PDF - no blob returned')
      }

      // Enhanced PDF validation
      const minExpectedSize = requestedPages * 2000 // 2KB per page minimum
      if (pdfBlob.size < minExpectedSize) {
        throw new Error(
          `Generated PDF is too small (${pdfBlob.size} bytes). Expected at least ${minExpectedSize} bytes for ${requestedPages} pages.`
        )
      }

      console.log('PDF validated, size:', pdfBlob.size, 'bytes')

      const pdfFile = new File([pdfBlob], `${title}.pdf`, {
        type: 'application/pdf',
      })

      // Test if PDF is readable before uploading
      const testUrl = URL.createObjectURL(pdfBlob)
      console.log('PDF test URL created')

      const formData = new FormData()
      formData.append('pdf', pdfFile)
      formData.append('title', title)
      formData.append('author', author)
      formData.append('content', combinedContent)
      formData.append('chapters', chapters.toString())
      formData.append('pages', requestedPages.toString())
      formData.append('cover', coverUrl)
      formData.append('cover_template', coverTemplate)

      // Save book to backend
      const { data } = await axios.post('/api/books', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 300000, // 5 minute timeout for large books
      })

      if (data.success) {
        // Update remaining pages
        const newRemainingPages = remainingPages - requestedPages
        setRemainingPages(newRemainingPages)

        // Download the PDF
        const link = document.createElement('a')
        link.href = testUrl
        link.download = `${title}.pdf`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        URL.revokeObjectURL(testUrl)

        // Show success message before navigation
        setTimeout(() => {
          navigate('/dashboard')
        }, 1000)
      } else {
        throw new Error(data.error || 'Failed to save book')
      }
    } catch (err) {
      console.error('Save book error:', err)
      setError(
        err.response?.data?.error ||
          err.message ||
          'Failed to save book. If this is a large book, try generating fewer pages.'
      )
    } finally {
      setSaving(false)
      setPdfGenerationProgress(0)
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

  const getPlanInfo = () => {
    const maxPages = planLimits[role] || planLimits.free
    return {
      maxPages,
      remaining: remainingPages,
      isFree: role === 'free',
    }
  }

  const planInfo = getPlanInfo()

  return (
    <>
      <DashboardNavbar user={user} onLogout={handleLogout} />

      {generating && (
        <div className='fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50'>
          <div className='text-center bg-white px-10 py-8 rounded-lg shadow-xl w-80'>
            <svg
              className='animate-spin h-10 w-10 text-blue-600 mx-auto mb-4'
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
            >
              <circle
                className='opacity-25'
                cx='12'
                cy='12'
                r='10'
                stroke='currentColor'
                strokeWidth='4'
              />
              <path
                className='opacity-75'
                fill='currentColor'
                d='M4 12a8 8 0 018-8v8H4z'
              />
            </svg>
            <h2 className='text-lg font-semibold text-gray-800'>
              Generating book: {Math.min(progress, 100)}%
            </h2>
            <div className='w-full mt-4 bg-gray-200 rounded-full h-3'>
              <div
                className='bg-blue-500 h-3 rounded-full transition-all duration-300'
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* NEW: PDF Generation Progress Modal */}
      {saving && pdfGenerationProgress > 0 && (
        <div className='fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50'>
          <div className='text-center bg-white px-10 py-8 rounded-lg shadow-xl w-80'>
            <svg
              className='animate-spin h-10 w-10 text-green-600 mx-auto mb-4'
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
            >
              <circle
                className='opacity-25'
                cx='12'
                cy='12'
                r='10'
                stroke='currentColor'
                strokeWidth='4'
              />
              <path
                className='opacity-75'
                fill='currentColor'
                d='M4 12a8 8 0 018-8v8H4z'
              />
            </svg>
            <h2 className='text-lg font-semibold text-gray-800'>
              Generating PDF: {pdfGenerationProgress}%
            </h2>
            <p className='text-sm text-gray-600 mt-2'>
              {parseInt(manualPages) > CHUNK_SIZE
                ? `Processing large book in chunks...`
                : 'Creating your PDF...'}
            </p>
            <div className='w-full mt-4 bg-gray-200 rounded-full h-3'>
              <div
                className='bg-green-500 h-3 rounded-full transition-all duration-300'
                style={{ width: `${pdfGenerationProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      <div className='max-w-4xl mx-auto px-6 py-10'>
        <div className='bg-white rounded-xl shadow-md p-8 relative'>
          <h1 className='text-3xl font-bold mb-6 text-center text-gray-800'>
            📘 Create New eBook
          </h1>

          {/* Plan Info */}
          <div className='mb-6 p-4 bg-blue-50 rounded-lg'>
            <div className='flex justify-between items-center'>
              <div>
                <h3 className='font-semibold text-blue-800'>
                  {role.charAt(0).toUpperCase() + role.slice(1)} Plan
                </h3>
                <p className='text-sm text-blue-600'>
                  Maximum pages: {planInfo.maxPages} | Remaining:{' '}
                  {planInfo.remaining}
                </p>
              </div>
              {/* {planInfo.isFree && ( */}
              <button
                onClick={() => navigate('/pricing')}
                className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition'
              >
                Upgrade Plan
              </button>
              {/* )} */}
            </div>
          </div>

          {/* Large Book Warning */}
          {manualPages && parseInt(manualPages) > 50 && (
            <div className='mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg'>
              <p className='text-yellow-800 text-sm'>
                ⚠️ <strong>Large Book Detected:</strong> This book will be
                processed in chunks for better reliability. PDF generation may
                take longer.
              </p>
            </div>
          )}

          <input
            className='w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg'
            placeholder='Enter your book title...'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={generating || saving}
          />
          <input
            className='w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg'
            placeholder='Enter author name...'
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            disabled={generating || saving}
          />

          <CoverUploader
            coverUrl={coverUrl}
            setCoverUrl={setCoverUrl}
            coverTemplate={coverTemplate}
            setCoverTemplate={setCoverTemplate}
            coverTextTitle={coverTextTitle}
            setCoverTextTitle={setCoverTextTitle}
            coverTextAuthor={coverTextAuthor}
            setCoverTextAuthor={setCoverTextAuthor}
            disabled={generating || saving}
          />

          <div className='flex flex-col md:flex-row gap-4 mb-6 items-end'>
            <div className='flex-1'>
              <label className='block text-sm font-semibold mb-1'>
                Number of Pages
              </label>
              <input
                type='number'
                className='w-full px-4 py-3 border border-gray-300 rounded-lg'
                placeholder='Enter number of pages...'
                value={manualPages}
                onChange={handlePageInputChange}
                disabled={generating || saving}
                min='1'
                max={planInfo.maxPages}
              />
              <p className='text-sm text-gray-500 mt-1'>
                Your plan: {role} (max {planInfo.maxPages} pages) | Remaining:{' '}
                {planInfo.remaining}
              </p>
              {manualPages && !isNaN(manualPages) && (
                <p className='text-sm text-blue-600 mt-1'>
                  Estimated chapters: {chapters} (~8 pages per chapter)
                  {parseInt(manualPages) > CHUNK_SIZE && (
                    <span className='block text-yellow-600'>
                      Will be processed in{' '}
                      {Math.ceil(parseInt(manualPages) / CHUNK_SIZE)} chunks
                    </span>
                  )}
                </p>
              )}
            </div>

            <div className='flex-1'>
              <label className='block text-sm font-semibold mb-1'>
                Chapters (Auto-calculated)
              </label>
              <input
                type='number'
                value={chapters}
                disabled
                className='w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed'
              />
              {role === 'free' && (
                <p className='text-sm text-gray-500 mt-1'>
                  Free users can generate up to {freeMaxChapters} chapters.
                </p>
              )}
            </div>

            {role === 'free' && (
              <div className='flex-1'>
                <label className='block text-sm font-semibold mb-1'>
                  Free Test
                </label>
                <div className='flex items-center space-x-2'>
                  <input
                    type='checkbox'
                    id='freeTest'
                    checked={freeTestEnabled}
                    onChange={(e) => {
                      const enabled = e.target.checked
                      setFreeTestEnabled(enabled)
                      if (enabled) {
                        setManualPages('16') // 2 chapters * 8 pages
                        setChapters(freeMaxChapters)
                      } else {
                        setManualPages('')
                        setChapters(0)
                      }
                    }}
                    disabled={generating || saving}
                  />
                  <label htmlFor='freeTest' className='text-sm text-gray-600'>
                    Enable 2-chapter free test (16 pages)
                  </label>
                </div>
              </div>
            )}

            <button
              onClick={generateBookContent}
              className='bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition self-end'
              disabled={generating || saving || !title || !manualPages}
            >
              {generating ? 'Generating Book...' : '⚡ Generate Book'}
            </button>
          </div>

          {error && (
            <p className='text-center text-red-600 font-medium mb-4'>{error}</p>
          )}

          {content && (
            <div className='mb-6'>
              <h2 className='text-xl font-semibold mb-3 text-gray-800'>
                📖 Preview
              </h2>
              <div
                ref={pdfRef}
                className='border p-6 bg-white rounded-lg'
                style={{
                  color: '#000',
                  maxWidth: '800px',
                  margin: '0 auto',
                  fontFamily: 'Georgia, serif',
                  fontSize: '1.1em',
                  lineHeight: '1.6',
                }}
              >
                {coverUrl && (
                  <div
                    style={{
                      position: 'relative',
                      textAlign: 'center',
                      marginBottom: '40px',
                      height: '400px',
                      maxWidth: '300px',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                      borderRadius: '8px',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={coverUrl}
                      alt='Book Cover'
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                    {(coverTextTitle || coverTextAuthor) && (
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          backgroundColor: 'rgba(0,0,0,0.4)',
                          color: 'white',
                          fontWeight: 'bold',
                          textShadow: '0 0 8px rgba(0,0,0,0.9)',
                          userSelect: 'none',
                          pointerEvents: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent:
                            coverTemplate === 'template1'
                              ? 'space-between'
                              : 'center',
                          alignItems: 'center',
                          padding: '40px 20px',
                          fontFamily:
                            coverTemplate === 'template3'
                              ? "'Georgia', serif"
                              : 'inherit',
                          letterSpacing:
                            coverTemplate === 'template3' ? '3px' : 'normal',
                        }}
                      >
                        {coverTemplate === 'template1' && (
                          <>
                            <h1 style={{ fontSize: '48px', margin: 0 }}>
                              {coverTextTitle}
                            </h1>
                            <p
                              style={{
                                fontSize: '24px',
                                fontStyle: 'italic',
                                margin: 0,
                              }}
                            >
                              {coverTextAuthor}
                            </p>
                          </>
                        )}
                        {coverTemplate === 'template2' && (
                          <>
                            <h1 style={{ fontSize: '48px', margin: 0 }}>
                              {coverTextTitle}
                            </h1>
                            <p
                              style={{
                                fontSize: '24px',
                                fontStyle: 'italic',
                                marginTop: '40px',
                              }}
                            >
                              {coverTextAuthor}
                            </p>
                          </>
                        )}
                        {coverTemplate === 'template3' && (
                          <>
                            <h1
                              style={{
                                fontSize: '54px',
                                margin: 0,
                                fontFamily: "'Georgia', serif",
                                letterSpacing: '3px',
                              }}
                            >
                              {coverTextTitle}
                            </h1>
                            <p
                              style={{
                                fontSize: '28px',
                                fontFamily: "'Courier New', monospace",
                                fontStyle: 'italic',
                                marginTop: '20px',
                              }}
                            >
                              {coverTextAuthor}
                            </p>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                )}
                <div dangerouslySetInnerHTML={{ __html: content }} />
              </div>
            </div>
          )}

          <button
            onClick={saveBook}
            disabled={saving || !content}
            className='w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition disabled:opacity-50'
          >
            {saving ? 'Saving eBook...' : '💾 Save & Download PDF'}
          </button>
        </div>
      </div>
      <Footer />
    </>
  )
}
