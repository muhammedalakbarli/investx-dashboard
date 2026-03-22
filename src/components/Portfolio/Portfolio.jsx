import './Portfolio.scss';

const Portfolio = () => {
  const assets = [
    { id: 1, name: 'Bitcoin', amount: '0.45 BTC', value: '$28,500', color: '#F7931A' },
    { id: 2, name: 'Ethereum', amount: '2.5 ETH', value: '$6,250', color: '#627EEA' },
    { id: 3, name: 'USDT', amount: '1,200 USDT', value: '$1,200', color: '#26A17B' },
  ];

  return (
    <div className="portfolio-container">
      <div className="balance-card">
        <p>Ümumi Balans</p>
        <h2>$35,950.00</h2>
        <span className="profit">+5.2% Bu gün</span>
      </div>
      
      <div className="assets-list">
        <h3>Aktivləriniz</h3>
        {assets.map(asset => (
          <div key={asset.id} className="asset-item">
            <div className="asset-dot" style={{ backgroundColor: asset.color }}></div>
            <div className="asset-name">
              <strong>{asset.name}</strong>
              <span>{asset.amount}</span>
            </div>
            <div className="asset-value">{asset.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;