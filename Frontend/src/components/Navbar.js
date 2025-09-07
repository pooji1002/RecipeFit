import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';

const Navbar = ({ onSearch }) => {
  const { user, logout } = useContext(AuthContext);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearchChange = (e) => setSearchQuery(e.target.value);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="bg-white/70 backdrop-blur-xl shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        {/* Logo */}
<Link to="/" className="text-2xl font-bold text-blue-500 flex items-center space-x-9">
  <i className="fas fa-utensils text-3xl"></i> {/* Spoon/utensil icon */}
  <span>Recipe Fit</span>
</Link>
{/* Inside Navbar */}
<nav className="hidden md:flex items-center space-x-40"></nav>
<div className="relative">

 
</div>


  {/* Centered Navigation Links */}
<nav className="hidden md:flex items-center justify-center flex-1 space-x-16">
  <Link
    to="/landing"
    className="text-gray-600 hover:text-blue-500 transition-colors duration-200 font-medium"
  >
    Personalized Plan
  </Link>
  <Link
    to="/"
    className="text-gray-700 hover:text-blue-500 transition-colors duration-200 font-medium"
  >
    Home
  </Link>
  <div className="relative">
    <button
      onClick={() => setIsMoreOpen(!isMoreOpen)}
      className="text-gray-700 hover:text-blue-500 transition-colors duration-200 font-medium"
    >
      More
    </button>
    {isMoreOpen && (
      <div className="absolute left-0 mt-2 w-48 bg-white/80 backdrop-blur-lg border border-white/30 rounded-xl shadow-lg z-10">
        {user && (
          <>
            <Link
              to="/profile"
              className="block px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors"
              onClick={() => setIsMoreOpen(false)}
            >
              My Profile
            </Link>
            <Link
              to="/create-recipe"
              className="block px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors"
              onClick={() => setIsMoreOpen(false)}
            >
              Create Recipe
            </Link>
          </>
        )}
      </div>
    )}
  </div>
</nav>


        {/* Right-side */}
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              {/* Profile */}
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full shadow-sm">
                <i className="fas fa-user-circle text-2xl text-blue-500"></i>
                <span className="text-gray-800 font-medium">{user.username || user.email}</span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white py-2 px-4 rounded-full font-semibold hover:bg-red-600 transition-colors duration-200 shadow-sm"
              >
                Log Out
              </button>
            </>
          ) : (
            <div className="hidden md:flex space-x-2">
              <Link to="/signup">
                <button className="flex items-center bg-white/80 backdrop-blur-sm border border-blue-500 text-blue-500 px-4 py-2 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-colors duration-200 shadow-sm">
                  <i className="fas fa-user-plus mr-2"></i>
                  Sign Up
                </button>
              </Link>
              <Link to="/login">
                <button className="flex items-center bg-blue-300 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-400 transition-colors duration-200 shadow-sm">
                  <i className="fas fa-sign-in-alt mr-2"></i>
                  Log In
                </button>
              </Link>
            </div>
          )}

          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="flex items-center">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search recipes..."
                className="pl-4 pr-12 py-2 w-48 md:w-64 border rounded-full border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white/90 backdrop-blur-sm text-gray-800"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 rounded-r-full text-white bg-blue-300 hover:bg-blue-400 transition-colors duration-200"
              >
                <i className="fas fa-search"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
