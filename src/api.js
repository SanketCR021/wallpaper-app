const API_KEY = import.meta.env.VITE_PEXELS_API_KEY;
const BASE_URL = 'https://api.pexels.com/v1';

const headers = {
  Authorization: API_KEY,
};

export async function searchPhotos(query, page = 1, orientation = '') {
  const params = new URLSearchParams({
    query,
    page,
    per_page: 30,
  });

  if (orientation && orientation !== 'all') {
    params.append('orientation', orientation);
  }

  const response = await fetch(`${BASE_URL}/search?${params}`, { headers });

  if (!response.ok) {
    throw new Error('Failed to fetch photos');
  }

  return response.json();
}

export async function getCurated(page = 1, orientation = '') {
  const params = new URLSearchParams({
    page,
    per_page: 30,
  });

  if (orientation && orientation !== 'all') {
    params.append('orientation', orientation);
  }

  const response = await fetch(`${BASE_URL}/curated?${params}`, { headers });

  if (!response.ok) {
    throw new Error('Failed to fetch curated photos');
  }

  return response.json();
}
