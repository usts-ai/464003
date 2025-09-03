import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const PerformanceChart: React.FC = () => {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep'];
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          boxWidth: 8
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        bodyFont: {
          size: 13
        },
        titleFont: {
          size: 14,
          weight: 'bold'
        }
      }
    },
    scales: {
      y: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
        ticks: {
          font: {
            size: 11
          }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 11
          }
        }
      }
    },
    interaction: {
      intersect: false,
      mode: 'index' as const
    },
    elements: {
      line: {
        tension: 0.3
      },
      point: {
        radius: 3,
        hoverRadius: 5
      }
    }
  };

  const data = {
    labels: months,
    datasets: [
      {
        label: 'Revenu',
        data: [12000, 14300, 13800, 15200, 17500, 16800, 18500, 19200, 21000],
        borderColor: '#1E88E5',
        backgroundColor: 'rgba(30, 136, 229, 0.1)',
        fill: true,
        borderWidth: 2,
        pointBackgroundColor: '#1E88E5'
      },
      {
        label: 'Nombre d\'affiliations',
        data: [220, 240, 235, 260, 280, 275, 300, 310, 330],
        borderColor: '#7B1FA2',
        backgroundColor: 'rgba(123, 31, 162, 0.05)',
        fill: true,
        borderWidth: 2,
        pointBackgroundColor: '#7B1FA2'
      },
      {
        label: 'Conversions IA',
        data: [80, 100, 110, 115, 140, 135, 155, 165, 170],
        borderColor: '#43A047',
        backgroundColor: 'rgba(67, 160, 71, 0.05)',
        fill: true,
        borderWidth: 2,
        pointBackgroundColor: '#43A047'
      }
    ]
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Performance Globale</h3>
        <div className="flex space-x-2">
          {['1M', '3M', '6M', 'YTD', '1A', 'Tout'].map((period, index) => (
            <button
              key={index}
              className={`px-3 py-1 text-xs rounded-md transition-all ${
                index === 2
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-80">
        <Line options={options} data={data} />
      </div>
      
      <div className="grid grid-cols-3 gap-4 mt-6 text-center">
        {[
          { label: 'Croissance Revenu', value: '+24.8%', color: 'text-blue-600' },
          { label: 'Croissance Affiliés', value: '+18.3%', color: 'text-purple-600' },
          { label: 'Efficacité IA', value: '+35.6%', color: 'text-green-600' }
        ].map((stat, index) => (
          <div key={index} className="bg-gray-50 rounded-xl p-3">
            <div className="text-sm text-gray-500">{stat.label}</div>
            <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default PerformanceChart;
