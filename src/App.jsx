import React, { useState, useEffect, useCallback } from 'react';

// Komponentlərin importu
import Sidebar from './components/Sidebar/Sidebar';
import Hero from './components/Hero/Hero';
import Portfolio from './components/Portfolio/Portfolio';
import MarketCard from './components/MarketCard/MarketCard';
import AnalyticsChart from './components/AnalyticsChart/AnalyticsChart'; // Yeni əlavə

// Stillər
import './styles/main.scss';

/**
 * Senior Tip: API URL-ləri və konfiqurasiyaları proyektin kökündə 
 * və ya .env faylında saxlamaq daha doğrudur.
 */
const COINGECKO_API = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,binancecoin,solana,cardano,ripple&order=market_cap_desc';

const App = () => {
  // --- State Management ---
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [error, setError] = useState(null);

  // --- Handlers ---
  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  /**
   * Senior Tip: Data fetch məntiqini useCallback ilə sarmalayırıq ki, 
   * hər render-də funksiya yenidən yaradılmasın (Performans).
   */
  const fetchMarketData = useCallback(async () => {
    try {
      // Professional Error Handling
      const response = await fetch(COINGECKO_API);
      if (!response.ok) throw new Error('Məlumatları çəkmək mümkün olmadı.');
      
      const data = await response.json();
      setCoins(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // --- Side Effects ---
  useEffect(() => {
    fetchMarketData();

    // Real-time Update (Hər 60 saniyədən bir)
    const interval = setInterval(fetchMarketData, 60000);
    
    // Memory Leak-in qarşısını almaq üçün təmizləmə
    return () => clearInterval(interval);
  }, [fetchMarketData]);

  // --- Render Helpers ---
  const renderMarketContent = () => {
    if (loading) {
      return (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Maliyyə bazarları yüklənir...</p>
        </div>
      );
    }

    if (error) return <div className="error-message">⚠️ Xəta: {error}</div>;

    return (
      <div className="market-grid">
        {coins.map((coin) => (
          <MarketCard
            key={coin.id}
            name={coin.name}
            symbol={coin.symbol.toUpperCase()}
            price={coin.current_price}
            change={coin.price_change_percentage_24h?.toFixed(2) || 0}
          />
        ))}
      </div>
    );
  };

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Sidebar - Naviqasiya Layer-i */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="content">
        
        {/* Header Actions */}
        <header className="top-bar">
          <div className="search-placeholder">
            {/* Gələcəkdə bura search bar əlavə edə bilərsən */}
          </div>
          <button onClick={toggleTheme} className="theme-btn">
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </header>

        {/* Hero Section - Intro */}
        <Hero />

        {/* Analitika və Portfolio Layer-i */}
        <div className="dashboard-grid">
          <Portfolio />
          <AnalyticsChart /> 
        </div>

        {/* Market Data Section */}
        <section className="market-section">
          <header className="section-header">
            <div className="title-group">
              <h2>Canlı Bazarlar</h2>
              <span className="live-badge">Live</span>
            </div>
            <p>Real vaxt rejimində qlobal aktivlərin analizi</p>
          </header>

          {renderMarketContent()}
        </section>
      </main>
    </div>
  );
};

export default App;