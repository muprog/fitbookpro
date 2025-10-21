import { useRef, useState, useEffect } from 'react';

export default function Video() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);

  // Play/Pause toggle
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  // Update progress bar as video plays
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const progressPercent = (video.currentTime / video.duration) * 100;
    setProgress(progressPercent);
  };

  // Seek video on progress bar click
  const handleProgressClick = (e) => {
    const video = videoRef.current;
    if (!video) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * video.duration;
    video.currentTime = newTime;
  };

  // Change volume
  const handleVolumeChange = (e) => {
    const video = videoRef.current;
    if (!video) return;
    const newVolume = parseFloat(e.target.value);
    video.volume = newVolume;
    setVolume(newVolume);
  };

  // Pause video on unmount
  useEffect(() => {
    return () => {
      if (videoRef.current) videoRef.current.pause();
    };
  }, []);

  return (
    <section className="py-12 bg-white flex justify-center px-6">
      <div className="max-w-4xl w-full rounded-xl shadow-lg overflow-hidden bg-black relative select-none">
        {/* Video Element */}
        <video
          ref={videoRef}
          className="w-full h-auto cursor-pointer"
          onClick={togglePlay}
          onTimeUpdate={handleTimeUpdate}
          preload="metadata"
          poster="https://fitbookpro.ai/intro-thumb.png"
        >
          <source src="https://fitbookpro.ai/intro-demo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Play Button Overlay */}
        {!isPlaying && (
          <button
            onClick={togglePlay}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                       bg-indigo-600 bg-opacity-75 hover:bg-opacity-90
                       rounded-full p-4 flex items-center justify-center transition"
            aria-label="Play Video"
          >
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        )}

        {/* Controls Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 px-4 py-2 flex items-center space-x-4">
          {/* Progress Bar */}
          <div
            className="flex-1 h-1 bg-gray-600 rounded cursor-pointer relative"
            onClick={handleProgressClick}
            aria-label="Video progress bar"
          >
            <div
              className="h-1 bg-indigo-500 rounded"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Volume Control */}
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            className="w-24 cursor-pointer"
            aria-label="Volume control"
          />

          {/* Play/Pause Toggle */}
          <button
            onClick={togglePlay}
            className="text-white hover:text-indigo-400"
            aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
          >
            {isPlaying ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
