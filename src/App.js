import React, { useState, useEffect } from "react";

export default function App() {
  // Stories array (Picsum URLs)
  const [stories, setStories] = useState([
    { id: 1, image: "https://picsum.photos/id/237/400/700", username: "Alice" },
    { id: 2, image: "https://picsum.photos/id/238/400/700", username: "Bob" },
    { id: 3, image: "https://picsum.photos/id/239/400/700", username: "Charlie" },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [imgLoading, setImgLoading] = useState(false);

  // Auto-advance progress
  useEffect(() => {
    let timer;
    if (viewerOpen) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            goNext();
            return 0;
          }
          return prev + 1;
        });
      }, 50);
    }
    return () => clearInterval(timer);
  }, [viewerOpen, currentIndex]);

  const openViewer = (index) => {
    setCurrentIndex(index);
    setViewerOpen(true);
    setImgLoading(true);
    setProgress(0);
  };

  const closeViewer = () => {
    setViewerOpen(false);
    setProgress(0);
  };

  const goNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setImgLoading(true);
      setProgress(0);
    } else closeViewer();
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setImgLoading(true);
      setProgress(0);
    }
  };

  const handleViewerTap = (e) => {
    const x = e.clientX;
    const width = window.innerWidth;
    if (x < width / 2) goPrev();
    else goNext();
  };

  if (stories.length === 0)
    return <p className="text-center mt-10 text-white">Loading stories...</p>;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-3">
      {/* Thumbnails */}
      <div className="flex space-x-3 overflow-x-auto mb-5">
        {stories.map((story, index) => (
          <div
            key={story.id}
            onClick={() => openViewer(index)}
            className="cursor-pointer flex flex-col items-center"
          >
            <img
              src={story.image}
              alt={story.username}
              className="w-16 h-16 rounded-full border-2 border-pink-500 object-cover"
            />
            <p className="text-xs mt-1">{story.username}</p>
          </div>
        ))}
      </div>

      {/* Story Viewer */}
      {viewerOpen && (
        <div
          className="fixed inset-0 bg-black flex items-center justify-center"
          onClick={handleViewerTap}
        >
          {/* Progress Bar */}
          <div className="absolute top-4 left-4 right-4 flex space-x-1">
            {stories.map((_, i) => (
              <div
                key={i}
                className="h-1 flex-1 bg-gray-700"
                style={{
                  background:
                    i < currentIndex
                      ? "#fff"
                      : i === currentIndex
                      ? `linear-gradient(to right, white ${progress}%, gray ${progress}%)`
                      : "#555",
                }}
              ></div>
            ))}
          </div>

          {/* Loading spinner */}
          {imgLoading && (
            <div className="absolute flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-white/40 border-t-white animate-spin rounded-full"></div>
            </div>
          )}

          {/* Story image */}
          <img
            src={stories[currentIndex].image}
            alt={stories[currentIndex].username}
            className={`w-full h-full object-contain transition-opacity duration-500 ${
              imgLoading ? "opacity-0" : "opacity-100"
            }`}
            onLoad={() => setImgLoading(false)}
            onError={() => setImgLoading(false)}
          />

          {/* Close button */}
          <button
            onClick={closeViewer}
            className="absolute top-4 right-4 bg-black bg-opacity-50 px-3 py-1 rounded"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
