import './MarketCard.scss';

const MarketCard = ({ name, symbol, price, change }) => {
  const isPositive = change > 0;

  return (
    <div className="market-card">
      <div className="card-info">
        <h3>{name} <span>({symbol})</span></h3>
        <p className="price">${price.toLocaleString()}</p>
      </div>
      <div className={`card-change ${isPositive ? 'up' : 'down'}`}>
        {isPositive ? '▲' : '▼'} {Math.abs(change)}%
      </div>
    </div>
  );
};

export default MarketCard;