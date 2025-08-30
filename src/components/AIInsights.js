import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AIInsights = ({ carbonData, aiAnalysis }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [insights, setInsights] = useState(aiAnalysis);

  useEffect(() => {
    if (!aiAnalysis && carbonData) {
      generateInsights();
    }
  }, [carbonData, aiAnalysis]);

  const generateInsights = async () => {
    setIsLoading(true);
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockInsights = {
      summary: generateSummaryInsight(carbonData),
      recommendations: generateRecommendations(carbonData),
      trends: generateTrendAnalysis(carbonData),
      goals: generateGoals(carbonData)
    };
    
    setInsights(mockInsights);
    setIsLoading(false);
  };

  const generateSummaryInsight = (data) => {
    const { total, breakdown } = data;
    const highestCategory = Object.keys(breakdown).reduce((a, b) => 
      breakdown[a] > breakdown[b] ? a : b
    );
    
    return {
      type: "Analysis Summary",
      content: `Your carbon footprint of ${total} tons CO2/year is primarily driven by ${highestCategory}, which accounts for ${((breakdown[highestCategory] / total) * 100).toFixed(1)}% of your total emissions. This suggests that focusing on ${highestCategory}-related changes could have the most significant impact on reducing your environmental footprint.`
    };
  };

  const generateRecommendations = (data) => {
    const { total, breakdown } = data;
    const recommendations = [];

    if (breakdown.transportation > 2) {
      recommendations.push("Consider carpooling, using public transport, or switching to an electric vehicle to reduce transportation emissions by up to 50%.");
    }

    if (breakdown.energy > 3) {
      recommendations.push("Switch to renewable energy sources or improve home insulation to reduce energy consumption by 20-30%.");
    }

    if (breakdown.diet > 2) {
      recommendations.push("Reducing meat consumption by 2-3 meals per week could lower your diet-related emissions by 15-25%.");
    }

    if (breakdown.lifestyle > 1.5) {
      recommendations.push("Buy less, buy local, and choose sustainable products to reduce lifestyle emissions by 10-20%.");
    }

    recommendations.push("Offset remaining emissions through verified carbon offset programs focusing on reforestation or renewable energy projects.");

    return {
      type: "AI Recommendations",
      items: recommendations
    };
  };

  const generateTrendAnalysis = (data) => {
    const { total } = data;
    let trend = "moderate";
    let comparison = "average";

    if (total < 8) {
      trend = "low";
      comparison = "below average";
    } else if (total > 15) {
      trend = "high";
      comparison = "above average";
    }

    return {
      type: "Trend Analysis",
      content: `Your carbon footprint is ${comparison} compared to typical users in developed countries. The AI model predicts that with moderate lifestyle changes, you could reduce your footprint by 25-40% within 12 months. Key areas showing the highest potential for improvement are transportation and energy consumption.`
    };
  };

  const generateGoals = (data) => {
    const { total } = data;
    const shortTerm = Math.max(total * 0.85, 2);
    const longTerm = Math.max(total * 0.6, 1.5);

    return {
      type: "Personalized Goals",
      shortTerm: {
        target: shortTerm.toFixed(1),
        timeframe: "6 months",
        actions: ["Switch to LED lighting", "Reduce car trips by 20%", "Eat plant-based meals 3x/week"]
      },
      longTerm: {
        target: longTerm.toFixed(1),
        timeframe: "2 years", 
        actions: ["Install solar panels", "Switch to electric vehicle", "Achieve carbon neutrality through offsets"]
      }
    };
  };

  if (!carbonData) {
    return (
      <div className="container">
        <div className="card" style={{textAlign: 'center', padding: '3rem'}}>
          <h2>No Data Available</h2>
          <p>Please calculate your carbon footprint first to get AI insights.</p>
          <Link to="/calculator" className="btn">
            Go to Calculator
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="insights-container">
        <h1 className="calculator-title">AI-Powered Insights</h1>

        {isLoading ? (
          <div className="card" style={{textAlign: 'center', padding: '3rem'}}>
            <div className="loading-spinner" style={{width: '40px', height: '40px', margin: '0 auto 1rem'}}></div>
            <h3>AI is analyzing your carbon footprint...</h3>
            <p style={{color: '#6b7280'}}>This may take a few moments</p>
          </div>
        ) : insights ? (
          <>
            {/* Summary Insight */}
            <div className="card insight-card">
              <div className="insight-type">{insights.summary.type}</div>
              <div className="insight-content">{insights.summary.content}</div>
            </div>

            {/* Recommendations */}
            <div className="card insight-card">
              <div className="insight-type">{insights.recommendations.type}</div>
              <div className="insight-content">
                <p style={{marginBottom: '1rem'}}>Based on your footprint analysis, here are personalized recommendations:</p>
                <ul className="recommendation-list">
                  {insights.recommendations.items.map((recommendation, index) => (
                    <li key={index}>{recommendation}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Trend Analysis */}
            <div className="card insight-card">
              <div className="insight-type">{insights.trends.type}</div>
              <div className="insight-content">{insights.trends.content}</div>
            </div>

            {/* Goals */}
            <div className="card insight-card">
              <div className="insight-type">{insights.goals.type}</div>
              <div className="insight-content">
                <div className="grid grid-2">
                  <div>
                    <h3 style={{marginBottom: '1rem', color: '#059669'}}>
                      Short-term Goal ({insights.goals.shortTerm.timeframe})
                    </h3>
                    <p style={{fontSize: '1.5rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem'}}>
                      {insights.goals.shortTerm.target} tons CO2/year
                    </p>
                    <ul style={{color: '#6b7280', lineHeight: '1.6'}}>
                      {insights.goals.shortTerm.actions.map((action, index) => (
                        <li key={index}>• {action}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 style={{marginBottom: '1rem', color: '#059669'}}>
                      Long-term Goal ({insights.goals.longTerm.timeframe})
                    </h3>
                    <p style={{fontSize: '1.5rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem'}}>
                      {insights.goals.longTerm.target} tons CO2/year
                    </p>
                    <ul style={{color: '#6b7280', lineHeight: '1.6'}}>
                      {insights.goals.longTerm.actions.map((action, index) => (
                        <li key={index}>• {action}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Items */}
            <div className="card">
              <h2 className="section-header">🎯 Next Steps</h2>
              <div className="grid grid-2">
                <div>
                  <h3 style={{marginBottom: '1rem', color: '#374151'}}>This Week</h3>
                  <ul style={{color: '#6b7280', lineHeight: '1.8'}}>
                    <li>• Plan 2 plant-based meals</li>
                    <li>• Walk or bike for short trips</li>
                    <li>• Adjust thermostat by 2°F</li>
                    <li>• Research local recycling options</li>
                  </ul>
                </div>
                <div>
                  <h3 style={{marginBottom: '1rem', color: '#374151'}}>This Month</h3>
                  <ul style={{color: '#6b7280', lineHeight: '1.8'}}>
                    <li>• Switch to LED bulbs</li>
                    <li>• Plan a staycation instead of flying</li>
                    <li>• Start composting organic waste</li>
                    <li>• Research renewable energy options</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div style={{textAlign: 'center', marginTop: '2rem'}}>
              <Link to="/results" className="btn btn-secondary">
                View Results Again
              </Link>
            </div>

            {/* Calculator Button - Bottom */}
            <div style={{textAlign: 'center', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #e5e7eb'}}>
              <Link to="/calculator" className="btn">
                Recalculate Footprint
              </Link>
            </div>
          </>
        ) : (
          <div className="card" style={{textAlign: 'center', padding: '3rem'}}>
            <h3>Generating AI Insights</h3>
            <p style={{color: '#6b7280', marginBottom: '2rem'}}>Click below to analyze your carbon footprint</p>
            <button onClick={generateInsights} className="btn">
              Generate AI Analysis
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIInsights;
