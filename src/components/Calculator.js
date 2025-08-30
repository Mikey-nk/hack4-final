import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateCarbonFootprint, generateAIAnalysis } from '../utils/calculations';
import { saveCalculation } from '../utils/firebaseServices';

const Calculator = ({ setCarbonData, setAiAnalysis, currentUser }) => {
  const navigate = useNavigate();
  const [isCalculating, setIsCalculating] = useState(false);
  
  const [formData, setFormData] = useState({
    // Transportation
    carMiles: '',
    carType: 'gasoline',
    publicTransport: '',
    flights: '',
    
    // Energy
    electricity: '',
    gas: '',
    oil: '',
    
    // Diet
    dietType: 'mixed',
    meatFrequency: '3-4',
    
    // Lifestyle
    shopping: '',
    wasteGeneration: '',
    recycling: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsCalculating(true);

    try {
      // Calculate carbon footprint
      const carbonResults = calculateCarbonFootprint(formData);
      setCarbonData(carbonResults);

      // Generate AI analysis
      const aiResults = await generateAIAnalysis(formData, carbonResults);
      setAiAnalysis(aiResults);

      // Save calculation to Firestore if user is authenticated
      if (currentUser) {
        try {
          await saveCalculation(currentUser.uid, formData, carbonResults, aiResults);
          console.log('Calculation saved successfully');
        } catch (saveError) {
          console.error('Failed to save calculation:', saveError);
          // Continue to results even if save fails
        }
      }

      // Navigate to results
      navigate('/results');
    } catch (error) {
      console.error('Error calculating carbon footprint:', error);
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="container">
      <div className="calculator-container">
        <h1 className="calculator-title">Carbon Footprint Calculator</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-2">
            {/* Transportation Section */}
            <div className="card calculator-section">
              <h2 className="section-header">🚗 Transportation</h2>
              
              <div className="input-group">
                <label htmlFor="carMiles">Miles driven per month</label>
                <input
                  type="number"
                  id="carMiles"
                  name="carMiles"
                  value={formData.carMiles}
                  onChange={handleInputChange}
                  placeholder="e.g. 1200"
                />
              </div>

              <div className="input-group">
                <label htmlFor="carType">Vehicle type</label>
                <select
                  id="carType"
                  name="carType"
                  value={formData.carType}
                  onChange={handleInputChange}
                >
                  <option value="gasoline">Gasoline Car</option>
                  <option value="diesel">Diesel Car</option>
                  <option value="hybrid">Hybrid Car</option>
                  <option value="electric">Electric Car</option>
                  <option value="none">No Car</option>
                </select>
              </div>

              <div className="input-group">
                <label htmlFor="publicTransport">Public transport miles per month</label>
                <input
                  type="number"
                  id="publicTransport"
                  name="publicTransport"
                  value={formData.publicTransport}
                  onChange={handleInputChange}
                  placeholder="e.g. 200"
                />
              </div>

              <div className="input-group">
                <label htmlFor="flights">Flight hours per year</label>
                <input
                  type="number"
                  id="flights"
                  name="flights"
                  value={formData.flights}
                  onChange={handleInputChange}
                  placeholder="e.g. 10"
                />
              </div>
            </div>

            {/* Energy Section */}
            <div className="card calculator-section">
              <h2 className="section-header">⚡ Home Energy</h2>
              
              <div className="input-group">
                <label htmlFor="electricity">Monthly electricity bill ($)</label>
                <input
                  type="number"
                  id="electricity"
                  name="electricity"
                  value={formData.electricity}
                  onChange={handleInputChange}
                  placeholder="e.g. 120"
                />
              </div>

              <div className="input-group">
                <label htmlFor="gas">Monthly natural gas bill ($)</label>
                <input
                  type="number"
                  id="gas"
                  name="gas"
                  value={formData.gas}
                  onChange={handleInputChange}
                  placeholder="e.g. 80"
                />
              </div>

              <div className="input-group">
                <label htmlFor="oil">Monthly heating oil bill ($)</label>
                <input
                  type="number"
                  id="oil"
                  name="oil"
                  value={formData.oil}
                  onChange={handleInputChange}
                  placeholder="e.g. 0"
                />
              </div>
            </div>

            {/* Diet Section */}
            <div className="card calculator-section">
              <h2 className="section-header">🍽️ Diet & Food</h2>
              
              <div className="input-group">
                <label htmlFor="dietType">Diet type</label>
                <select
                  id="dietType"
                  name="dietType"
                  value={formData.dietType}
                  onChange={handleInputChange}
                >
                  <option value="vegan">Vegan</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="pescatarian">Pescatarian</option>
                  <option value="mixed">Mixed Diet</option>
                  <option value="heavy-meat">Heavy Meat Eater</option>
                </select>
              </div>

              <div className="input-group">
                <label htmlFor="meatFrequency">Meat meals per week</label>
                <select
                  id="meatFrequency"
                  name="meatFrequency"
                  value={formData.meatFrequency}
                  onChange={handleInputChange}
                >
                  <option value="0">0</option>
                  <option value="1-2">1-2</option>
                  <option value="3-4">3-4</option>
                  <option value="5-7">5-7</option>
                  <option value="8-10">8-10</option>
                  <option value="10+">10+</option>
                </select>
              </div>
            </div>

            {/* Lifestyle Section */}
            <div className="card calculator-section">
              <h2 className="section-header">🛍️ Lifestyle</h2>
              
              <div className="input-group">
                <label htmlFor="shopping">Monthly shopping spending ($)</label>
                <input
                  type="number"
                  id="shopping"
                  name="shopping"
                  value={formData.shopping}
                  onChange={handleInputChange}
                  placeholder="e.g. 400"
                />
              </div>

              <div className="input-group">
                <label htmlFor="wasteGeneration">Waste bags per week</label>
                <input
                  type="number"
                  id="wasteGeneration"
                  name="wasteGeneration"
                  value={formData.wasteGeneration}
                  onChange={handleInputChange}
                  placeholder="e.g. 3"
                />
              </div>

              <div className="input-group">
                <label htmlFor="recycling">Recycling frequency</label>
                <select
                  id="recycling"
                  name="recycling"
                  value={formData.recycling}
                  onChange={handleInputChange}
                >
                  <option value="never">Never</option>
                  <option value="sometimes">Sometimes</option>
                  <option value="often">Often</option>
                  <option value="always">Always</option>
                </select>
              </div>
            </div>
          </div>

          <div className="card" style={{marginTop: '2rem'}}>
            <button 
              type="submit" 
              className="btn calculate-button"
              disabled={isCalculating}
            >
              {isCalculating ? (
                <>
                  <span className="loading-spinner"></span>
                  Calculating...
                </>
              ) : (
                'Calculate My Carbon Footprint'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Calculator;
