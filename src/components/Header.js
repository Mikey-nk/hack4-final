import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = ({ isAuthenticated, setIsAuthenticated, currentUser }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userName');
    setIsAuthenticated(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            🌱 EcoTracker
          </Link>
          <nav>
            <ul className="nav-links">
              <li>
                <Link 
                  to="/" 
                  className={location.pathname === '/' ? 'active' : ''}
                >
                  Home
                </Link>
              </li>
              {isAuthenticated && (
                <>
                  <li>
                    <Link 
                      to="/calculator" 
                      className={location.pathname === '/calculator' ? 'active' : ''}
                    >
                      Calculator
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/history" 
                      className={location.pathname === '/history' ? 'active' : ''}
                    >
                      History
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/results" 
                      className={location.pathname === '/results' ? 'active' : ''}
                    >
                      Results
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/ai-insights" 
                      className={location.pathname === '/ai-insights' ? 'active' : ''}
                    >
                      AI Insights
                    </Link>
                  </li>
                </>
              )}
              {!isAuthenticated ? (
                <>
                  <li>
                    <Link 
                      to="/login" 
                      className={location.pathname === '/login' ? 'active' : ''}
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/register" 
                      className={location.pathname === '/register' ? 'active' : ''}
                    >
                      Register
                    </Link>
                  </li>
                </>
              ) : (
                <li>
                  <button 
                    onClick={handleLogout}
                    className="btn btn-secondary"
                  >
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
