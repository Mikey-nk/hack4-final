import React, { useState, useEffect } from 'react';
import { getUserCalculations, getUserCalculationStats } from '../utils/firebaseServices';

const CalculationHistory = ({ currentUser }) => {
  const [calculations, setCalculations] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'

  useEffect(() => {
    const fetchCalculationHistory = async () => {
      if (!currentUser) {
        setError('Please log in to view your calculation history');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        console.log('Fetching calculation history for user:', currentUser.uid);
        console.log('Current user object:', currentUser);
        
        const [userCalculations, userStats] = await Promise.all([
          getUserCalculations(currentUser.uid),
          getUserCalculationStats(currentUser.uid)
        ]);

        console.log('Fetched calculations:', userCalculations);
        console.log('Fetched stats:', userStats);

        setCalculations(userCalculations);
        setStats(userStats);
        setError(''); // Clear any previous errors
      } catch (err) {
        console.error('Detailed error fetching calculation history:');
        console.error('Error code:', err.code);
        console.error('Error message:', err.message);
        console.error('Full error:', err);
        
        if (err.code === 'permission-denied') {
          setError('Permission denied. Please check if you are logged in and Firebase security rules allow read access.');
        } else if (err.code === 'unavailable') {
          setError('Database temporarily unavailable. Please try again later.');
        } else {
          setError(`Failed to load calculation history: ${err.message}`);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCalculationHistory();
  }, [currentUser]);

  const formatEmissionCategory = (category) => {
    const categoryMap = {
      transportation: '🚗 Transportation',
      energy: '⚡ Energy',
      diet: '🍽️ Diet',
      lifestyle: '🛍️ Lifestyle'
    };
    return categoryMap[category] || category;
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your calculation history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="card">
          <h1>Calculation History</h1>
          <div className="error-message">{error}</div>
          {!currentUser && (
            <div style={{ marginTop: '1rem' }}>
              <a href="/login" className="btn">Login to View History</a>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="history-container">
        <h1>Your Calculation History</h1>

        {currentUser && (
          <div className="user-info">
            <p>Welcome back, {currentUser.displayName || currentUser.email}!</p>
            <p><strong>User ID:</strong> {currentUser.uid}</p>
          </div>
        )}

        {stats && (
          <div className="stats-overview">
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Calculations</h3>
                <p className="stat-number">{stats.totalCalculations}</p>
              </div>
              <div className="stat-card">
                <h3>Average Footprint</h3>
                <p className="stat-number">{stats.averageFootprint} tons CO₂</p>
              </div>
              <div className="stat-card">
                <h3>Latest Footprint</h3>
                <p className="stat-number">{stats.latestFootprint} tons CO₂</p>
              </div>
              <div className="stat-card">
                <h3>Trend</h3>
                <p className={`stat-trend ${stats.trend}`}>
                  {stats.trend === 'improving' ? '📈 Improving' : 
                   stats.trend === 'increasing' ? '📉 Increasing' : 
                   stats.trend === 'insufficient_data' ? '📊 Not enough data' : '—'}
                </p>
              </div>
            </div>
          </div>
        )}

        {calculations.length === 0 ? (
          <div className="card no-calculations">
            <h2>No calculations yet</h2>
            <p>You haven't performed any carbon footprint calculations yet.</p>
            <a href="/calculator" className="btn">Start Your First Calculation</a>
          </div>
        ) : (
          <div className="calculations-section">
            <div className="section-header">
              <h2>Past Calculations ({calculations.length})</h2>
              <div className="view-toggle">
                <button 
                  onClick={() => setViewMode('table')} 
                  className={`btn ${viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Table View
                </button>
                <button 
                  onClick={() => setViewMode('cards')} 
                  className={`btn ${viewMode === 'cards' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Card View
                </button>
              </div>
            </div>

            {viewMode === 'table' ? (
              <div className="calculations-table-container">
                <table className="calculations-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Date</th>
                      <th>Total CO₂ (tons/year)</th>
                      <th>🚗 Transportation</th>
                      <th>⚡ Energy</th>
                      <th>🍽️ Diet</th>
                      <th>🛍️ Lifestyle</th>
                      <th>Top Category</th>
                      <th>vs US Average</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calculations.map((calc, index) => (
                      <tr key={calc.id}>
                        <td>{calculations.length - index}</td>
                        <td>{calc.formattedDate}</td>
                        <td className="total-emissions">
                          <strong>{calc.summary.total}</strong>
                        </td>
                        <td>{calc.carbonResults?.breakdown?.transportation?.toFixed(2) || '0.00'}</td>
                        <td>{calc.carbonResults?.breakdown?.energy?.toFixed(2) || '0.00'}</td>
                        <td>{calc.carbonResults?.breakdown?.diet?.toFixed(2) || '0.00'}</td>
                        <td>{calc.carbonResults?.breakdown?.lifestyle?.toFixed(2) || '0.00'}</td>
                        <td>{formatEmissionCategory(calc.summary.topCategory)}</td>
                        <td className={calc.summary.total > 16.1 ? 'above-average' : 'below-average'}>
                          {calc.summary.total > 16.1 ? '📈 Above' : '📉 Below'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="calculations-list">
                {calculations.map((calc, index) => (
                  <div key={calc.id} className="calculation-card">
                    <div className="calculation-header">
                      <h3>Calculation #{calculations.length - index}</h3>
                      <span className="calculation-date">{calc.formattedDate}</span>
                    </div>
                    
                    <div className="calculation-summary">
                      <div className="total-emissions">
                        <strong>{calc.summary.total} tons CO₂/year</strong>
                      </div>
                      <div className="top-category">
                        Highest impact: {formatEmissionCategory(calc.summary.topCategory)}
                      </div>
                    </div>

                    {calc.carbonResults?.breakdown && (
                      <div className="breakdown-preview">
                        <div className="breakdown-row">
                          <span>🚗 Transportation:</span>
                          <span>{calc.carbonResults.breakdown.transportation?.toFixed(2) || 0} tons</span>
                        </div>
                        <div className="breakdown-row">
                          <span>⚡ Energy:</span>
                          <span>{calc.carbonResults.breakdown.energy?.toFixed(2) || 0} tons</span>
                        </div>
                        <div className="breakdown-row">
                          <span>🍽️ Diet:</span>
                          <span>{calc.carbonResults.breakdown.diet?.toFixed(2) || 0} tons</span>
                        </div>
                        <div className="breakdown-row">
                          <span>🛍️ Lifestyle:</span>
                          <span>{calc.carbonResults.breakdown.lifestyle?.toFixed(2) || 0} tons</span>
                        </div>
                      </div>
                    )}

                    {calc.aiAnalysis?.summary && (
                      <div className="ai-summary">
                        <h4>AI Insights:</h4>
                        <p>{calc.aiAnalysis.summary}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CalculationHistory;
