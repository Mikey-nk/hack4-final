import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import Header from './components/Header';
import Home from './components/Home';
import Calculator from './components/Calculator';
import Results from './components/Results';
import AIInsights from './components/AIInsights';
import Login from './components/Login';
import Register from './components/Register';
import CalculationHistory from './components/CalculationHistory';
import './App.css';

function App() {
  const [carbonData, setCarbonData] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for authentication state changes
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);
        setCurrentUser(user);
      } else {
        setIsAuthenticated(false);
        setCurrentUser(null);
      }
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Header 
          isAuthenticated={isAuthenticated} 
          setIsAuthenticated={setIsAuthenticated}
          currentUser={currentUser}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/login" 
              element={<Login setIsAuthenticated={setIsAuthenticated} />} 
            />
            <Route 
              path="/register" 
              element={<Register setIsAuthenticated={setIsAuthenticated} />} 
            />
            <Route 
              path="/calculator" 
              element={
                <Calculator 
                  setCarbonData={setCarbonData}
                  setAiAnalysis={setAiAnalysis}
                  currentUser={currentUser}
                />
              } 
            />
            <Route 
              path="/results" 
              element={
                <Results 
                  carbonData={carbonData}
                  aiAnalysis={aiAnalysis}
                  currentUser={currentUser}
                />
              } 
            />
            <Route 
              path="/ai-insights" 
              element={
                <AIInsights 
                  carbonData={carbonData}
                  aiAnalysis={aiAnalysis}
                  currentUser={currentUser}
                />
              } 
            />
            <Route 
              path="/history" 
              element={<CalculationHistory currentUser={currentUser} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
