import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';
import { useParams, useNavigate } from 'react-router-dom';

export default function BookPreview() {
  const { bookId } = useParams();
  const [book, setBook] = useState(null);
  const [chapters, setChapters] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const { data: bookData, error: bookError } = await supabase
        .from('books')
        .select('*')
        .eq('id', bookId)
        .single();
      if (bookError) return navigate('/');

      setBook(bookData);

      const { data: chaptersData, error: chaptersError } = await supabase
        .from('chapters')
        .select('*')
        .eq('book_id', bookId)
        .order('chapter_number', { ascending: true });
      if (chaptersError) return alert(chaptersError.message);

      setChapters(chaptersData);
    }
    fetchData();
  }, [bookId, navigate]);

  const downloadHTML = () => {
    const fullContent = chapters
      .map(
        (ch) =>
          `<h2>Chapter ${ch.chapter_number}: ${ch.title}</h2>${ch.content}<div><strong>Notes:</strong>${ch.user_notes || ''}</div>`
      )
      .join('<hr/>');

    const html = `
      <html>
      <head><title>${book.title}</title></head>
      <body>
        <h1>${book.title}</h1>
        ${fullContent}
      </body>
      </html>`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${book.title.replace(/\s+/g, '_')}.html`;
    a.click();

    URL.revokeObjectURL(url);
  };

  if (!book) return <p>Loading book...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">{book.title}</h1>
      {chapters.map((ch) => (
        <section key={ch.chapter_number} className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            Chapter {ch.chapter_number}: {ch.title}
          </h2>
          <div dangerouslySetInnerHTML={{ __html: ch.content }} className="prose" />
          {ch.user_notes && (
            <div className="mt-2 p-2 bg-gray-100 rounded">
              <strong>Notes:</strong>
              <div dangerouslySetInnerHTML={{ __html: ch.user_notes }} />
            </div>
          )}
          <hr className="my-6" />
        </section>
      ))}
      <button
        onClick={downloadHTML}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        Download Full Book (HTML)
      </button>
    </div>
  );
}
