import React from 'react';

export default function CoverUploader({
  coverUrl,
  setCoverUrl,
  coverTemplate,
  setCoverTemplate,
  coverTextTitle,
  setCoverTextTitle,
  coverTextAuthor,
  setCoverTextAuthor,
  disabled,
}) {
  const handleCoverUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setCoverUrl(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <div className="mb-6">
        <label className="block font-medium text-sm mb-2">Upload Cover Background Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleCoverUpload}
          disabled={disabled}
          className="block w-full text-sm text-gray-700
            file:mr-4 file:py-2 file:px-4 file:rounded file:border-0
            file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />
      </div>

      <div className="mb-4">
        <label className="block font-medium text-sm mb-2">Choose Cover Template</label>
        <select
          value={coverTemplate}
          onChange={(e) => setCoverTemplate(e.target.value)}
          disabled={disabled}
          className="w-full px-3 py-2 border rounded"
        >
          <option value="template1">📘 Title Top / Author Bottom</option>
          <option value="template2">📗 Title Center / Author Bottom</option>
          <option value="template3">📙 Stylish Centered (Fancy Fonts)</option>
        </select>
      </div>

      {coverUrl && (
        <>
          <input
            type="text"
            className="w-full px-3 py-2 mb-2 border rounded"
            placeholder="Book Title on Cover"
            value={coverTextTitle}
            onChange={(e) => setCoverTextTitle(e.target.value)}
            disabled={disabled}
          />
          <input
            type="text"
            className="w-full px-3 py-2 mb-6 border rounded"
            placeholder="Author Name on Cover"
            value={coverTextAuthor}
            onChange={(e) => setCoverTextAuthor(e.target.value)}
            disabled={disabled}
          />
        </>
      )}

      {coverUrl && (
        <div className="mb-6 text-center relative inline-block max-w-xs mx-auto">
          <img
            src={coverUrl}
            alt="Book Cover"
            className="rounded-lg shadow-md w-full object-cover"
            style={{ maxHeight: '400px' }}
          />

          {(coverTextTitle || coverTextAuthor) && (
            <div
              className="absolute top-0 left-0 w-full h-full flex flex-col px-4 py-6 text-white"
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                textShadow: '0 0 8px rgba(0,0,0,0.9)',
                fontWeight: 'bold',
                userSelect: 'none',
                pointerEvents: 'none',
                justifyContent:
                  coverTemplate === 'template1'
                    ? 'space-between'
                    : coverTemplate === 'template2'
                    ? 'center'
                    : 'center',
                alignItems: 'center',
              }}
            >
              {coverTemplate === 'template1' && (
                <>
                  <h1 className="text-4xl">{coverTextTitle}</h1>
                  <div className="flex-1" />
                  <p className="text-xl italic">{coverTextAuthor}</p>
                </>
              )}
              {coverTemplate === 'template2' && (
                <>
                  <div className="flex-1" />
                  <h1 className="text-4xl">{coverTextTitle}</h1>
                  <div className="flex-1" />
                  <p className="text-xl italic">{coverTextAuthor}</p>
                </>
              )}
              {coverTemplate === 'template3' && (
                <>
                  <div className="flex-1" />
                  <h1 className="text-5xl font-serif tracking-wide">{coverTextTitle}</h1>
                  <p className="text-2xl font-mono mt-2 italic">{coverTextAuthor}</p>
                  <div className="flex-1" />
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
