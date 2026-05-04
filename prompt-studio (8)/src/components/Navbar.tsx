import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Menu, X, Plus, Shield, Search } from 'lucide-react';
import { Link, useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import Login from './Login';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { currentUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const navigate = useNavigate();
  const location = useLocation();
  
  const isAdmin = currentUser?.email === 'artistkj@gmail.com';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    // If not on home page, navigate to home page first
    if (location.pathname !== '/') {
      navigate('/?q=' + encodeURIComponent(query));
      return;
    }

    if (query) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
          <Sparkles className="w-6 h-6 text-gold-500 group-hover:animate-pulse" />
          <span className="font-display font-bold text-xl tracking-wide hidden sm:block">
            Prompt <span className="text-gradient-gold">Studio</span>
          </span>
        </Link>
        
        {/* Search Bar */}
        <div className="flex-1 max-w-md relative hidden sm:flex items-center">
          <Search className="w-4 h-4 absolute left-3 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search prompts..." 
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full bg-white/5 border border-surface-border rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-gold-500/50 transition-colors placeholder:text-gray-500"
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="/#categories" className="text-sm font-medium hover:text-gold-500 transition-colors">Categories</a>
          <a href="/#free" className="text-sm font-medium hover:text-gold-500 transition-colors">Free Prompts</a>
          <a href="/#premium" className="text-sm font-medium text-gradient-gold hover:opacity-80 transition-opacity">Premium Packs</a>
          {currentUser && (
            <Link to="/upload" className="text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors flex items-center gap-1">
              <Plus className="w-4 h-4" /> Upload
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" className="text-sm font-bold text-red-500 hover:text-red-400 transition-colors flex items-center gap-1">
              <Shield className="w-4 h-4" /> Admin
            </Link>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Login />
          <a href="/#premium" className="btn-primary py-2 px-5 text-sm">Get VIP Access</a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-300 hover:text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass border-t border-surface-border mt-3"
        >
          <div className="flex flex-col px-4 py-4 gap-4">
            <div className="relative flex items-center mb-2">
              <Search className="w-4 h-4 absolute left-3 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search prompts..." 
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-white/5 border border-surface-border rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-gold-500/50 transition-colors"
              />
            </div>
            
            <a href="/#categories" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium hover:text-gold-500">Categories</a>
            <a href="/#free" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium hover:text-gold-500">Free Prompts</a>
            <a href="/#premium" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium text-gold-500">Premium Packs</a>
            {currentUser && (
              <Link to="/upload" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium text-gold-400">Upload Prompt</Link>
            )}
            {isAdmin && (
              <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-red-500 flex items-center gap-1">
                <Shield className="w-4 h-4" /> Admin
              </Link>
            )}
            <div className="pt-2 border-t border-surface-border">
              <Login />
            </div>
            <a href="/#premium" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary w-full mt-2">Get VIP Access</a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
