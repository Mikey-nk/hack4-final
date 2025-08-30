import React from 'react';
import { Link } from 'react-router-dom';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Results = ({ carbonData, aiAnalysis }) => {
  if (!carbonData) {
    return (
      <div className="container">
        <div className="card" style={{textAlign: 'center', padding: '3rem'}}>
          <h2>No Data Available</h2>
          <p>Please calculate your carbon footprint first.</p>
          <Link to="/calculator" className="btn">
            Go to Calculator
          </Link>
        </div>
      </div>
    );
  }

  const { total, breakdown, comparison } = carbonData;

  const pieData = {
    labels: Object.keys(breakdown),
    datasets: [
      {
        data: Object.values(breakdown),
        backgroundColor: [
          '#10B981',
          '#3B82F6',
          '#8B5CF6',
          '#F59E0B',
          '#EF4444'
        ],
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  };

  const barData = {
    labels: ['Your Footprint', 'US Average', 'Global Average', 'Paris Agreement Target'],
    datasets: [
      {
        label: 'CO2 Tons/Year',
        data: [total, comparison.us_average, comparison.global_average, comparison.paris_target],
        backgroundColor: [
          '#10B981',
          '#6B7280',
          '#9CA3AF',
          '#059669'
        ],
        borderRadius: 6
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return (
    <div className="container">
      <div className="results-container">
        <h1 className="calculator-title">Your Carbon Footprint Results</h1>
        
        {/* Summary */}
        <div className="card results-summary">
          <div className="total-footprint">{total}</div>
          <div className="footprint-unit">tons CO2 per year</div>
          <p style={{marginTop: '1rem', color: '#6b7280'}}>
            {total > comparison.global_average 
              ? `Your footprint is ${(total - comparison.global_average).toFixed(1)} tons above the global average`
              : `Your footprint is ${(comparison.global_average - total).toFixed(1)} tons below the global average`
            }
          </p>
        </div>

        <div className="grid grid-2">
          {/* Breakdown Chart */}
          <div className="card">
            <h2 className="section-header">Footprint Breakdown</h2>
            <div style={{height: '300px'}}>
              <Pie data={pieData} options={chartOptions} />
            </div>
          </div>

          {/* Comparison Chart */}
          <div className="card">
            <h2 className="section-header">Global Comparison</h2>
            <div style={{height: '300px'}}>
              <Bar data={barData} options={barOptions} />
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="card breakdown-section">
          <h2 className="section-header">Detailed Breakdown</h2>
          {Object.entries(breakdown).map(([category, value]) => (
            <div key={category} className="breakdown-item">
              <span className="breakdown-label">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </span>
              <span className="breakdown-value">
                {value.toFixed(2)} tons CO2/year
              </span>
            </div>
          ))}
        </div>

        {/* Impact Analysis */}
        <div className="card">
          <h2 className="section-header">Impact Analysis</h2>
          <div className="grid grid-2">
            <div>
              <h3 style={{marginBottom: '1rem', color: '#374151'}}>Environmental Impact</h3>
              <ul style={{color: '#6b7280', lineHeight: '1.8'}}>
                <li>• Equivalent to {Math.round(total * 2204)} pounds of CO2</li>
                <li>• Same as burning {Math.round(total * 453)} pounds of coal</li>
                <li>• Equal to {Math.round(total * 2.5)} tree seedlings grown for 10 years</li>
                <li>• Comparable to driving {Math.round(total * 2400)} miles</li>
              </ul>
            </div>
            <div>
              <h3 style={{marginBottom: '1rem', color: '#374151'}}>Quick Actions</h3>
              <ul style={{color: '#6b7280', lineHeight: '1.8'}}>
                <li>• Switch to renewable energy</li>
                <li>• Reduce meat consumption</li>
                <li>• Use public transportation more</li>
                <li>• Improve home insulation</li>
                <li>• Buy local and seasonal food</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{textAlign: 'center', marginTop: '2rem'}}>
          <Link to="/ai-insights" className="btn" style={{marginRight: '1rem'}}>
            Get AI Insights & Recommendations
          </Link>
        </div>

        {/* Calculator Button - Bottom */}
        <div style={{textAlign: 'center', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #e5e7eb'}}>
          <Link to="/calculator" className="btn btn-secondary">
            Recalculate Footprint
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Results;
