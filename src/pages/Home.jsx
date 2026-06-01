import { useState, useEffect } from 'react';
import { getCurated, searchPhotos } from '../api';
import WallpaperGrid from '../components/WallpaperGrid';
import Lightbox from '../components/Lightbox';
import CategoryCard from '../components/CategoryCard';
import './Home.css';

const CATEGORIES = [
  'Nature',
  'Abstract',
  'Dark',
  'Minimal',
  'Space',
  'Architecture',
  'Ocean',
  'Flowers',
];

export default function Home({ orientation }) {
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
      const data = await getCurated(pageNum, orientationParam);

      setPhotos((prev) => (reset ? data.photos : [...prev, ...data.photos]));
      setHasMore(!!data.next_page);
    } catch (error) {
      console.error('Error fetching photos:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    setPage(1);
    fetchPhotos(1, true);
  }, [orientation]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPhotos(nextPage);
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__content container">
          <h1 className="hero__title">
            Discover Stunning
            <br />
            <span className="hero__title-accent">Wallpapers</span>
          </h1>
          <p className="hero__subtitle">
            Curated high-resolution wallpapers for your desktop and mobile devices.
            Powered by Pexels.
          </p>
        </div>
      </section>

      <div className="container">
        {/* Categories */}
        <section className="home__section">
          <h2 className="home__section-title">Explore Themes</h2>
          <div className="categories-grid">
            {CATEGORIES.map((cat, i) => (
              <CategoryCard key={cat} name={cat} index={i} />
            ))}
          </div>
        </section>

        {/* Trending */}
        <section className="home__section">
          <h2 className="home__section-title">Trending Wallpapers</h2>
          <WallpaperGrid
            photos={photos}
            onSelect={setSelectedPhoto}
            loading={loading}
          />

          {hasMore && !loading && (
            <div className="home__load-more">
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
        </section>
      </div>

      {selectedPhoto && (
        <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      )}
    </div>
  );
}
