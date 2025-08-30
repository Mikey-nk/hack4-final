// Carbon footprint calculation utilities

export const calculateCarbonFootprint = (formData) => {
  const breakdown = {
    transportation: calculateTransportation(formData),
    energy: calculateEnergy(formData),
    diet: calculateDiet(formData),
    lifestyle: calculateLifestyle(formData)
  };

  const total = Object.values(breakdown).reduce((sum, value) => sum + value, 0);

  return {
    total: parseFloat(total.toFixed(2)),
    breakdown,
    comparison: {
      us_average: 16.1,
      global_average: 4.8,
      paris_target: 2.3
    }
  };
};

const calculateTransportation = (data) => {
  let transportEmissions = 0;

  // Car emissions (tons CO2/year)
  if (data.carMiles && data.carMiles > 0) {
    const yearlyMiles = data.carMiles * 12;
    const emissionFactors = {
      gasoline: 0.0004, // tons CO2 per mile
      diesel: 0.00045,
      hybrid: 0.0002,
      electric: 0.0001,
      none: 0
    };
    transportEmissions += yearlyMiles * (emissionFactors[data.carType] || emissionFactors.gasoline);
  }

  // Public transport (lower emissions)
  if (data.publicTransport && data.publicTransport > 0) {
    transportEmissions += (data.publicTransport * 12) * 0.00015; // tons CO2 per mile
  }

  // Flights (high emissions)
  if (data.flights && data.flights > 0) {
    transportEmissions += data.flights * 0.09; // tons CO2 per hour of flight
  }

  return parseFloat(transportEmissions.toFixed(2));
};

const calculateEnergy = (data) => {
  let energyEmissions = 0;

  // Electricity (tons CO2/year)
  if (data.electricity && data.electricity > 0) {
    // Average: $0.12 per kWh, 0.0004 tons CO2 per kWh
    const monthlyKWh = data.electricity / 0.12;
    energyEmissions += (monthlyKWh * 12) * 0.0004;
  }

  // Natural gas (tons CO2/year)
  if (data.gas && data.gas > 0) {
    // Average: $1.02 per therm, 0.0053 tons CO2 per therm
    const monthlyTherms = data.gas / 1.02;
    energyEmissions += (monthlyTherms * 12) * 0.0053;
  }

  // Heating oil (tons CO2/year)
  if (data.oil && data.oil > 0) {
    // Average: $3.50 per gallon, 0.01 tons CO2 per gallon
    const monthlyGallons = data.oil / 3.50;
    energyEmissions += (monthlyGallons * 12) * 0.01;
  }

  return parseFloat(energyEmissions.toFixed(2));
};

const calculateDiet = (data) => {
  const dietEmissionFactors = {
    vegan: 1.5,
    vegetarian: 1.7,
    pescatarian: 2.3,
    mixed: 2.5,
    'heavy-meat': 3.3
  };

  const meatMultipliers = {
    '0': 0.8,
    '1-2': 0.9,
    '3-4': 1.0,
    '5-7': 1.2,
    '8-10': 1.4,
    '10+': 1.6
  };

  const baseDietEmissions = dietEmissionFactors[data.dietType] || dietEmissionFactors.mixed;
  const meatMultiplier = meatMultipliers[data.meatFrequency] || 1.0;

  return parseFloat((baseDietEmissions * meatMultiplier).toFixed(2));
};

const calculateLifestyle = (data) => {
  let lifestyleEmissions = 0;

  // Shopping emissions (based on spending)
  if (data.shopping && data.shopping > 0) {
    // Rough estimate: $1000/month shopping = ~1 ton CO2/year
    lifestyleEmissions += (data.shopping * 12) / 1000;
  }

  // Waste emissions
  if (data.wasteGeneration && data.wasteGeneration > 0) {
    // ~0.1 tons CO2 per bag per year
    lifestyleEmissions += (data.wasteGeneration * 52) * 0.002;
  }

  // Recycling reduction factor
  const recyclingFactors = {
    never: 1.0,
    sometimes: 0.9,
    often: 0.8,
    always: 0.7
  };

  const recyclingFactor = recyclingFactors[data.recycling] || 1.0;
  lifestyleEmissions *= recyclingFactor;

  return parseFloat(lifestyleEmissions.toFixed(2));
};

export const generateAIAnalysis = async (formData, carbonResults) => {
  // Simulate AI processing time
  await new Promise(resolve => setTimeout(resolve, 1500));

  const { total, breakdown } = carbonResults;
  
  // Find the highest emission category
  const highestCategory = Object.keys(breakdown).reduce((a, b) => 
    breakdown[a] > breakdown[b] ? a : b
  );

  // Generate insights based on the data
  const insights = {
    summary: `Your carbon footprint of ${total} tons CO2/year is ${total > 10 ? 'above' : 'below'} the typical range. ${highestCategory.charAt(0).toUpperCase() + highestCategory.slice(1)} contributes the most to your emissions.`,
    
    keyFindings: [
      `${highestCategory.charAt(0).toUpperCase() + highestCategory.slice(1)} accounts for ${((breakdown[highestCategory] / total) * 100).toFixed(0)}% of your total footprint`,
      total > 15 ? 'Your footprint is significantly above average - major changes recommended' 
                 : total < 5 ? 'Your footprint is well below average - you\'re doing great!'
                             : 'Your footprint is close to average - moderate improvements possible',
      breakdown.transportation > 5 ? 'Transportation is a major emission source' : 'Transportation emissions are manageable',
      breakdown.energy > 4 ? 'Home energy use needs optimization' : 'Energy consumption is reasonable'
    ],

    recommendations: generatePersonalizedRecommendations(formData, breakdown),
    
    impactPotential: calculateImpactPotential(breakdown),
    
    timeline: generateActionTimeline(breakdown)
  };

  return insights;
};

const generatePersonalizedRecommendations = (formData, breakdown) => {
  const recommendations = [];

  // Transportation recommendations
  if (breakdown.transportation > 3) {
    if (formData.carType === 'gasoline' || formData.carType === 'diesel') {
      recommendations.push({
        category: 'Transportation',
        action: 'Consider switching to a hybrid or electric vehicle',
        impact: 'Could reduce emissions by 2-4 tons CO2/year',
        difficulty: 'High'
      });
    }
    
    if (formData.carMiles > 800) {
      recommendations.push({
        category: 'Transportation', 
        action: 'Increase use of public transport or carpooling',
        impact: 'Could reduce emissions by 0.5-1.5 tons CO2/year',
        difficulty: 'Medium'
      });
    }

    if (formData.flights > 5) {
      recommendations.push({
        category: 'Transportation',
        action: 'Reduce air travel or choose direct flights',
        impact: 'Could reduce emissions by 0.5-2 tons CO2/year', 
        difficulty: 'Medium'
      });
    }
  }

  // Energy recommendations
  if (breakdown.energy > 3) {
    recommendations.push({
      category: 'Energy',
      action: 'Switch to renewable energy provider or install solar panels',
      impact: 'Could reduce emissions by 1-3 tons CO2/year',
      difficulty: 'Medium'
    });
    
    recommendations.push({
      category: 'Energy',
      action: 'Improve home insulation and use smart thermostat',
      impact: 'Could reduce emissions by 0.5-1 ton CO2/year',
      difficulty: 'Low'
    });
  }

  // Diet recommendations  
  if (breakdown.diet > 2 && (formData.dietType === 'mixed' || formData.dietType === 'heavy-meat')) {
    recommendations.push({
      category: 'Diet',
      action: 'Reduce meat consumption to 2-3 times per week',
      impact: 'Could reduce emissions by 0.3-0.8 tons CO2/year',
      difficulty: 'Low'
    });
  }

  // Lifestyle recommendations
  if (breakdown.lifestyle > 1) {
    recommendations.push({
      category: 'Lifestyle',
      action: 'Buy less, choose sustainable products, increase recycling',
      impact: 'Could reduce emissions by 0.2-0.6 tons CO2/year',
      difficulty: 'Low'
    });
  }

  return recommendations;
};

const calculateImpactPotential = (breakdown) => {
  const potential = {};
  
  Object.keys(breakdown).forEach(category => {
    const value = breakdown[category];
    if (value > 2) {
      potential[category] = {
        current: value,
        reducedBy25: value * 0.75,
        reducedBy50: value * 0.5,
        maxReduction: Math.max(value * 0.3, 0.5)
      };
    }
  });

  return potential;
};

const generateActionTimeline = (breakdown) => {
  const timeline = {
    immediate: [],
    shortTerm: [],
    longTerm: []
  };

  // Immediate actions (this week)
  timeline.immediate.push('Set thermostat 2°F lower');
  timeline.immediate.push('Plan plant-based meals');
  timeline.immediate.push('Combine errands into single trips');

  // Short-term actions (1-6 months)
  if (breakdown.energy > 2) {
    timeline.shortTerm.push('Switch to LED bulbs');
    timeline.shortTerm.push('Research renewable energy options');
  }
  
  if (breakdown.transportation > 3) {
    timeline.shortTerm.push('Explore public transport options');
    timeline.shortTerm.push('Consider bike commuting for short trips');
  }

  // Long-term actions (6+ months)
  if (breakdown.transportation > 4) {
    timeline.longTerm.push('Consider electric or hybrid vehicle');
  }
  
  if (breakdown.energy > 3) {
    timeline.longTerm.push('Install solar panels or join community solar');
    timeline.longTerm.push('Upgrade to energy-efficient appliances');
  }

  return timeline;
};
