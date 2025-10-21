import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabaseClient';
import dynamic from 'next/dynamic';

// Import ReactQuill dynamically if using Next.js, or just import normally
import 'react-quill/dist/quill.snow.css';
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export default function ChapterEditor() {
  const { bookId, chapterNumber } = useParams();
  const navigate = useNavigate();
  const [chapterContent, setChapterContent] = useState('');
  const [userNotes, setUserNotes] = useState('');
  const [chapterTitle, setChapterTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [book, setBook] = useState(null);

  useEffect(() => {
    // Fetch book info (optional)
    supabase.from('books').select('*').eq('id', bookId).single()
      .then(({ data }) => setBook(data));

    // Fetch existing chapter if exists
    supabase
      .from('chapters')
      .select('*')
      .eq('book_id', bookId)
      .eq('chapter_number', chapterNumber)
      .single()
      .then(({ data }) => {
        if (data) {
          setChapterContent(data.content);
          setUserNotes(data.user_notes || '');
          setChapterTitle(data.title || '');
        }
      });
  }, [bookId, chapterNumber]);

  const generateChapter = async () => {
    if (!chapterTitle) return alert('Enter chapter title');
    setLoading(true);
    try {
      const prompt = `Write a detailed chapter titled "${chapterTitle}" for the book titled "${book?.title || ''}". Approximately 3 pages.`;
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 1500,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate chapter content');
      const data = await response.json();
      const generatedContent = data.choices[0].message.content;

      setChapterContent(generatedContent);
    } catch (e) {
      alert(e.message);
    }
    setLoading(false);
  };

  const saveChapter = async () => {
    const { error } = await supabase
      .from('chapters')
      .upsert({
        book_id: bookId,
        chapter_number: Number(chapterNumber),
        title: chapterTitle,
        content: chapterContent,
        user_notes: userNotes,
      }, { onConflict: ['book_id', 'chapter_number'] });
    if (error) return alert(error.message);

    // Go to next chapter or preview
    if (Number(chapterNumber) < book.total_chapters) {
      navigate(`/book/${bookId}/chapter/${Number(chapterNumber) + 1}`);
    } else {
      navigate(`/book/${bookId}/preview`);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">
        Chapter {chapterNumber} / {book?.total_chapters || '?'}
      </h2>

      <input
        className="border w-full p-2 mb-3"
        placeholder="Chapter Title"
        value={chapterTitle}
        onChange={e => setChapterTitle(e.target.value)}
      />

      <button
        onClick={generateChapter}
        disabled={loading || !chapterTitle}
        className="bg-green-600 text-white px-4 py-2 mb-4 rounded disabled:opacity-50"
      >
        {loading ? 'Generating...' : 'Generate Chapter Content'}
      </button>

      <ReactQuill
        theme="snow"
        value={chapterContent}
        onChange={setChapterContent}
        className="mb-4"
        style={{ height: '300px' }}
      />

      <h3 className="font-semibold mb-1">Your Notes / Edits</h3>
      <ReactQuill
        theme="snow"
        value={userNotes}
        onChange={setUserNotes}
        className="mb-6"
        style={{ height: '150px' }}
      />

      <button
        onClick={saveChapter}
        className="bg-blue-700 text-white px-6 py-2 rounded"
      >
        Save & {Number(chapterNumber) < (book?.total_chapters || 0) ? 'Next Chapter' : 'Preview Book'}
      </button>
    </div>
  );
}
