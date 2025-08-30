import { 
  collection, 
  doc, 
  addDoc, 
  getDocs, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  Timestamp,
  increment 
} from 'firebase/firestore';
import { db } from '../firebase';

// Save a new calculation to Firestore with enhanced error logging
export const saveCalculation = async (userId, formData, carbonResults, aiAnalysis) => {
  try {
    console.log('Starting to save calculation for user:', userId);
    console.log('Current user authenticated:', !!userId);
    
    const calculationsRef = collection(db, 'calculations');
    console.log('Got calculations reference');
    
    // Start with simplified data structure to test basic save
    const basicCalculationData = {
      userId,
      formData,
      carbonResults,
      aiAnalysis,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };

    console.log('Attempting to save basic calculation data...');
    const docRef = await addDoc(calculationsRef, basicCalculationData);
    console.log('Basic calculation saved successfully with ID:', docRef.id);
    
    // Update user's calculations count
    console.log('Updating user calculations count...');
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      calculationsCount: increment(1),
      lastCalculationAt: Timestamp.now()
    });
    console.log('User calculations count updated successfully');

    return docRef.id;
  } catch (error) {
    console.error('Detailed error saving calculation:');
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    console.error('Full error:', error);
    throw error;
  }
};

// Helper function to organize recommendations by category
const organizeRecommendationsByCategory = (recommendations) => {
  const categoryRecommendations = {
    transportation: [],
    energy: [],
    diet: [],
    lifestyle: []
  };

  recommendations.forEach(rec => {
    const category = rec.category.toLowerCase();
    if (categoryRecommendations[category]) {
      categoryRecommendations[category].push(rec);
    }
  });

  return categoryRecommendations;
};

// Get all calculations for a user with enhanced formatting (Fixed index issue)
export const getUserCalculations = async (userId) => {
  try {
    const calculationsRef = collection(db, 'calculations');
    // Simplified query to avoid composite index requirement
    const q = query(
      calculationsRef, 
      where('userId', '==', userId)
    );
    
    const querySnapshot = await getDocs(q);
    const calculations = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      calculations.push({
        id: doc.id,
        ...data,
        // Format date for display
        formattedDate: data.createdAt?.toDate().toLocaleDateString() || 'Unknown date',
        // Add summary for quick viewing
        summary: {
          total: data.carbonResults?.total || 0,
          topCategory: getTopEmissionCategory(data.carbonResults?.breakdown || {}),
          date: data.createdAt?.toDate() || new Date()
        }
      });
    });

    // Sort by createdAt in JavaScript instead of Firestore
    calculations.sort((a, b) => {
      const dateA = a.summary.date;
      const dateB = b.summary.date;
      return dateB - dateA; // Descending order (newest first)
    });

    return calculations;
  } catch (error) {
    console.error('Error getting calculations:', error);
    throw error;
  }
};

// Helper function to get the category with highest emissions
const getTopEmissionCategory = (breakdown) => {
  if (!breakdown || Object.keys(breakdown).length === 0) return 'unknown';
  
  return Object.keys(breakdown).reduce((a, b) => 
    breakdown[a] > breakdown[b] ? a : b
  );
};

// Get calculation statistics for a user
export const getUserCalculationStats = async (userId) => {
  try {
    const calculations = await getUserCalculations(userId);
    
    if (calculations.length === 0) {
      return {
        totalCalculations: 0,
        averageFootprint: 0,
        lowestFootprint: 0,
        highestFootprint: 0,
        trend: 'none'
      };
    }

    const footprints = calculations.map(calc => calc.carbonResults?.total || 0);
    const totalFootprint = footprints.reduce((sum, val) => sum + val, 0);
    
    return {
      totalCalculations: calculations.length,
      averageFootprint: (totalFootprint / calculations.length).toFixed(2),
      lowestFootprint: Math.min(...footprints).toFixed(2),
      highestFootprint: Math.max(...footprints).toFixed(2),
      latestFootprint: footprints[0]?.toFixed(2) || 0,
      trend: calculations.length > 1 ? 
        (footprints[0] < footprints[1] ? 'improving' : 'increasing') : 'insufficient_data'
    };
  } catch (error) {
    console.error('Error getting calculation stats:', error);
    return {
      totalCalculations: 0,
      averageFootprint: 0,
      lowestFootprint: 0,
      highestFootprint: 0,
      trend: 'error'
    };
  }
};

// Get the count of calculations for a user
export const getCalculationsCount = async (userId) => {
  try {
    const calculations = await getUserCalculations(userId);
    return calculations.length;
  } catch (error) {
    console.error('Error getting calculations count:', error);
    return 0;
  }
};

// Get the latest calculation for a user
export const getLatestCalculation = async (userId) => {
  try {
    const calculations = await getUserCalculations(userId);
    return calculations.length > 0 ? calculations[0] : null;
  } catch (error) {
    console.error('Error getting latest calculation:', error);
    return null;
  }
};

// Delete a calculation
export const deleteCalculation = async (calculationId, userId) => {
  try {
    const calculationRef = doc(db, 'calculations', calculationId);
    await updateDoc(calculationRef, {
      deleted: true,
      deletedAt: Timestamp.now()
    });

    // Update user's calculations count using increment
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      calculationsCount: increment(-1)
    });
  } catch (error) {
    console.error('Error deleting calculation:', error);
    throw error;
  }
};
