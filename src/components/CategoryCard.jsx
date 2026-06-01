import { useNavigate } from 'react-router-dom';
import './CategoryCard.css';

const CATEGORY_COLORS = {
  nature: ['#2d6a4f', '#52b788'],
  abstract: ['#7b2cbf', '#c77dff'],
  dark: ['#212529', '#495057'],
  minimal: ['#6c757d', '#adb5bd'],
  space: ['#03045e', '#0077b6'],
  architecture: ['#774936', '#c38e70'],
  animals: ['#386641', '#6a994e'],
  city: ['#343a40', '#6c757d'],
  ocean: ['#005f73', '#0a9396'],
  flowers: ['#9d4edd', '#e0aaff'],
};

export default function CategoryCard({ name, index }) {
  const navigate = useNavigate();
  const colors = CATEGORY_COLORS[name.toLowerCase()] || ['#333', '#666'];
  const delay = index * 0.08;

  return (
    <div
      className="category-card"
      style={{
        background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
        animationDelay: `${delay}s`,
      }}
      onClick={() => navigate(`/category/${name.toLowerCase()}`)}
    >
      <span className="category-card__name">{name}</span>
      <div className="category-card__arrow">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </div>
    </div>
  );
}
