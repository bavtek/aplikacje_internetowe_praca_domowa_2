import { useState } from 'react';

export default function Gallery({ images }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const showPrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const showNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="galeria" className="gallery">
      <h2>Galeria</h2>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.src}
            alt={image.alt}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      {selectedIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Podgląd zdjęcia"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
            />
            <p>
              {images[selectedIndex].alt} ({selectedIndex + 1} / {images.length})
            </p>
            <div className="lightbox-controls">
              <button type="button" className="btn" onClick={showPrev}>
                ← Poprzednie
              </button>
              <button type="button" className="btn" onClick={() => setSelectedIndex(null)}>
                Zamknij ✕
              </button>
              <button type="button" className="btn" onClick={showNext}>
                Następne →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
