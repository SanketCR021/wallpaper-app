import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { searchPhotos } from '../api';
import WallpaperGrid from '../components/WallpaperGrid';
import Lightbox from '../components/Lightbox';
import './Category.css';

export default function Category({ orientation }) {
  const { name } = useParams();
  const navigate = useNavigate();
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchPhotos = async (pageNum, reset = false) => {
    try {
      if (pageNum === 1) setLoading(true);
      else setLoadingMore(true);

      const orientationParam = orientation === 'all' ? '' : orientation;
      const data = await searchPhotos(name, pageNum, orientationParam);

      setPhotos((prev) => (reset ? data.photos : [...prev, ...data.photos]));
      setHasMore(!!data.next_page);
    } catch (error) {
      console.error('Error fetching category photos:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setPhotos([]);
    fetchPhotos(1, true);
  }, [name, orientation]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPhotos(nextPage);
  };

  return (
    <div className="category-page">
      <div className="container">
        <div className="category-page__header">
          <button className="category-page__back" onClick={() => navigate('/')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </button>
          <h1 className="category-page__title">
            {name.charAt(0).toUpperCase() + name.slice(1)} Wallpapers
          </h1>
        </div>

        <WallpaperGrid
          photos={photos}
          onSelect={setSelectedPhoto}
          loading={loading}
        />

        {hasMore && !loading && photos.length > 0 && (
          <div className="category-page__load-more">
            <button
              className="load-more-btn"
              onClick={loadMore}
              disabled={loadingMore}
            >
              {loadingMore ? (
                <span className="load-more-btn__spinner" />
              ) : (
                'Load More'
              )}
            </button>
          </div>
        )}
      </div>

      {selectedPhoto && (
        <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      )}
    </div>
  );
}
