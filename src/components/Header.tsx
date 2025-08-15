import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-ruiru-green to-ruiru-primary shadow-xl sticky top-0 z-50 border-b-4 border-ruiru-accent">
      {/* Top contact bar */}
      <div className="bg-ruiru-white text-ruiru-dark text-xs md:text-sm flex justify-between items-center py-3 px-4 border-b border-ruiru-light">
        {/* Phone Number */}
        <div className="flex items-center space-x-3">
          <div className="bg-ruiru-primary p-2 rounded-full shadow-md">
            <Phone className="w-4 h-4 text-white" />
          </div>
          <a href="tel:+254755071166" className="text-ruiru-dark font-bold text-lg md:text-xl hover:text-ruiru-primary transition-colors duration-300">
            +254 755 071 166
          </a>
        </div>
        {/* Cart and Menu */}
        <div className="flex items-center space-x-3">
          <button className="bg-ruiru-accent hover:bg-ruiru-red-dark text-white font-bold py-2 px-4 rounded-full shadow-lg text-base hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-ruiru-red-light">
            <ShoppingCart className="w-5 h-5" />
          </button>
          <button
            onClick={toggleMenu}
            className="bg-ruiru-dark hover:bg-ruiru-secondary text-white font-bold py-2 px-4 rounded-full shadow-lg text-base hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-ruiru-light"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-ruiru-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-ruiru-primary to-ruiru-secondary p-3 rounded-xl shadow-lg">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-ruiru-dark">Ruiru Mabati</h1>
                <p className="text-sm text-ruiru-secondary">Rolling Mills</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <Link to="/" className="text-ruiru-dark hover:text-ruiru-primary font-semibold transition-colors duration-300 border-b-2 border-transparent hover:border-ruiru-primary py-2">
                Home
              </Link>
              <Link to="/products" className="text-ruiru-dark hover:text-ruiru-primary font-semibold transition-colors duration-300 border-b-2 border-transparent hover:border-ruiru-primary py-2">
                Products
              </Link>
              <Link to="/about" className="text-ruiru-dark hover:text-ruiru-primary font-semibold transition-colors duration-300 border-b-2 border-transparent hover:border-ruiru-primary py-2">
                About
              </Link>
              <Link to="/manufacturing" className="text-ruiru-dark hover:text-ruiru-primary font-semibold transition-colors duration-300 border-b-2 border-transparent hover:border-ruiru-primary py-2">
                Manufacturing
              </Link>
              <Link to="/contact" className="bg-ruiru-accent hover:bg-ruiru-red-dark text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                Contact
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-ruiru-light border-t border-ruiru-primary">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <Link to="/" className="block text-ruiru-dark hover:text-ruiru-primary font-semibold py-2 border-l-4 border-transparent hover:border-ruiru-primary pl-4 transition-all duration-300">
                Home
              </Link>
              <Link to="/products" className="block text-ruiru-dark hover:text-ruiru-primary font-semibold py-2 border-l-4 border-transparent hover:border-ruiru-primary pl-4 transition-all duration-300">
                Products
              </Link>
              <Link to="/about" className="block text-ruiru-dark hover:text-ruiru-primary font-semibold py-2 border-l-4 border-transparent hover:border-ruiru-primary pl-4 transition-all duration-300">
                About
              </Link>
              <Link to="/manufacturing" className="block text-ruiru-dark hover:text-ruiru-primary font-semibold py-2 border-l-4 border-transparent hover:border-ruiru-primary pl-4 transition-all duration-300">
                Manufacturing
              </Link>
              <Link to="/contact" className="block bg-ruiru-accent hover:bg-ruiru-red-dark text-white px-4 py-3 rounded-lg font-semibold transition-all duration-300 text-center">
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
