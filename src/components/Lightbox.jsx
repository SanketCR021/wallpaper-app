import { useEffect, useCallback, useState } from 'react';
import './Lightbox.css';

const DOWNLOAD_OPTIONS = [
  { key: 'original', label: 'Original', desc: 'Full resolution' },
  { key: 'large2x', label: 'Large 2x', desc: '~1880px wide' },
  { key: 'large', label: 'Large', desc: '~940px wide' },
  { key: 'medium', label: 'Medium', desc: '~350px tall' },
  { key: 'small', label: 'Small', desc: '~130px tall' },
];

export default function Lightbox({ photo, onClose }) {
  const [showOptions, setShowOptions] = useState(false);
  const [downloading, setDownloading] = useState(null);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        if (showOptions) {
          setShowOptions(false);
        } else {
          onClose();
        }
      }
    },
    [onClose, showOptions]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      if (showOptions) {
        setShowOptions(false);
      } else {
        onClose();
      }
    }
  };

  const handleDownload = async (sizeKey) => {
    const url = photo.src[sizeKey];
    if (!url) return;

    setDownloading(sizeKey);
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;

      // Extract extension from URL or default to jpg
      const ext = url.split('.').pop()?.split('?')[0] || 'jpg';
      link.download = `wallcraft-${photo.id}-${sizeKey}.${ext}`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback: open in new tab
      window.open(url, '_blank');
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div className="lightbox" onClick={handleBackdropClick}>
      <div className="lightbox__content">
        <button className="lightbox__close" onClick={onClose} title="Close (Esc)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="lightbox__image-container">
          <img
            className="lightbox__image"
            src={photo.src.large2x}
            alt={photo.alt || 'Wallpaper preview'}
          />
        </div>

        <div className="lightbox__info">
          <div className="lightbox__meta">
            <div className="lightbox__photographer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>{photo.photographer}</span>
            </div>
            <div className="lightbox__size">
              {photo.width} × {photo.height}
            </div>
          </div>

          <div className="lightbox__download-wrapper">
            <button
              className="lightbox__download-btn"
              onClick={() => setShowOptions(!showOptions)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download
              <svg className="lightbox__download-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: showOptions ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {showOptions && (
              <div className="lightbox__download-menu">
                {DOWNLOAD_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    className="lightbox__download-option"
                    onClick={() => handleDownload(opt.key)}
                    disabled={downloading === opt.key}
                  >
                    <div className="lightbox__download-option-info">
                      <span className="lightbox__download-option-label">
                        {opt.label}
                      </span>
                      <span className="lightbox__download-option-desc">
                        {opt.desc}
                      </span>
                    </div>
                    {downloading === opt.key ? (
                      <span className="lightbox__download-spinner" />
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
