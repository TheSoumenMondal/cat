import  { useState, useEffect, useCallback } from 'react';
import type { CatResponse, CatData } from './types/cat';
import { CatCard } from './components/CatCard';
import { RefreshIcon } from './components/Icons';
import './index.css';

export const App = () => {
  const [cat, setCat] = useState<CatData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRandomCat = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://api.freeapi.app/api/v1/public/cats/cat/random');
      if (!response.ok) {
        throw new Error('Failed to fetch cat data');
      }
      const json: CatResponse = await response.json();
      if (json.success && json.data) {
        setCat(json.data);
      } else {
        throw new Error(json.message || 'Unknown error occurred');
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An error occurred while fetching data');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRandomCat();
  }, [fetchRandomCat]);

  return (
    <div className="container">
      <div className="app-header">
        <h1 className="app-title">Discover Cats</h1>
        <p className="app-subtitle">Explore a new feline friend with every click</p>
      </div>

      {error && (
        <div className="error-container">
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '500px' }}>
           <div className="spinner"></div>
           <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>Summoning a cat...</p>
        </div>
      ) : cat ? (
        <>
          <CatCard cat={cat} />
          <div style={{ marginTop: '32px' }}>
            <button className="btn btn-primary" onClick={fetchRandomCat} disabled={loading}>
              <RefreshIcon />
              Discover Another
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
};

export default App;
