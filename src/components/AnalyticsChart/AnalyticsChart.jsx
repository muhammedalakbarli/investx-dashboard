import './AnalyticsChart.scss';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend
);

const AnalyticsChart = () => {
  const data = {
    labels: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'İyun'],
    datasets: [
      {
        fill: true,
        label: 'Ümumi Balans ($)',
        data: [12000, 19000, 15000, 25000, 22000, 35950],
        borderColor: '#0052FF',
        backgroundColor: 'rgba(0, 82, 255, 0.1)',
        tension: 0.4, // Xəttin yumşaqlığı
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Konteynerin ölçüsünə uyğunlaşması üçün
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { display: false }, ticks: { color: '#848e9c' } },
      x: { grid: { display: false }, ticks: { color: '#848e9c' } },
    },
  };

  return (
    <div className="analytics-card">
      <h3>Portfolio Analitikası</h3>
      <Line data={data} options={options} />
    </div>
  );
};

export default AnalyticsChart;