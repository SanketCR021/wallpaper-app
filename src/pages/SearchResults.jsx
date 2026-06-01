import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchPhotos } from '../api';
import WallpaperGrid from '../components/WallpaperGrid';
import Lightbox from '../components/Lightbox';
import './SearchResults.css';

export default function SearchResults({ orientation }) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [totalResults, setTotalResults] = useState(0);

  const fetchPhotos = async (searchQuery, pageNum, reset = false) => {
    if (!searchQuery) return;
    try {
      if (pageNum === 1) setLoading(true);
      else setLoadingMore(true);

      const orientationParam = orientation === 'all' ? '' : orientation;
      const data = await searchPhotos(searchQuery, pageNum, orientationParam);

      setPhotos((prev) => (reset ? data.photos : [...prev, ...data.photos]));
      setTotalResults(data.total_results);
      setHasMore(!!data.next_page);
    } catch (error) {
      console.error('Error searching photos:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setPhotos([]);
    fetchPhotos(query, 1, true);
  }, [query, orientation]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPhotos(query, nextPage);
  };

  return (
    <div className="search-results">
      <div className="container">
        <div className="search-results__header">
          <h1 className="search-results__title">
            Results for <span className="search-results__query">"{query}"</span>
          </h1>
          {totalResults > 0 && (
            <p className="search-results__count">
              {totalResults.toLocaleString()} wallpapers found
            </p>
          )}
        </div>

        <WallpaperGrid
          photos={photos}
          onSelect={setSelectedPhoto}
          loading={loading}
        />

        {hasMore && !loading && photos.length > 0 && (
          <div className="search-results__load-more">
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
