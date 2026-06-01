import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import Category from './pages/Category';
import './App.css';

export default function App() {
  const [orientation, setOrientation] = useState('all');

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="app">
          <Header
            orientation={orientation}
            onOrientationChange={setOrientation}
          />
          <main className="app__main">
            <Routes>
              <Route
                path="/"
                element={<Home orientation={orientation} />}
              />
              <Route
                path="/search"
                element={<SearchResults orientation={orientation} />}
              />
              <Route
                path="/category/:name"
                element={<Category orientation={orientation} />}
              />
            </Routes>
          </main>
          <footer className="app__footer">
            <div className="container">
              <p className="app__footer-text">
                Photos provided by{' '}
                <a
                  href="https://www.pexels.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="app__footer-link"
                >
                  Pexels
                </a>
              </p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
