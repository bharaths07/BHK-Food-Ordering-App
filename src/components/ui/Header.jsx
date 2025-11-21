import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItemCount, setCartItemCount] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  const searchRef = useRef(null);
  const accountRef = useRef(null);

  const navigationItems = [
    { path: '/menu-dashboard', label: 'Menu', icon: 'Home' },
    { path: '/food-category', label: 'Categories', icon: 'Grid' },
  ];

  const foodCategories = [
    { value: 'biryani', label: 'Biryani Varieties', path: '/food-category?category=biryani', itemCount: 12 },
    { value: 'kebabs', label: 'Kebabs & Starters', path: '/food-category?category=kebabs', itemCount: 8 },
    { value: 'curries', label: 'Curries & Gravies', path: '/food-category?category=curries', itemCount: 15 },
    { value: 'breads', label: 'Breads & Rotis', path: '/food-category?category=breads', itemCount: 6 },
    { value: 'desserts', label: 'Desserts', path: '/food-category?category=desserts', itemCount: 10 },
  ];

  const searchResults = [
    { id: 1, title: 'Chicken Biryani', category: 'Biryani', price: '₹299', image: '/assets/images/biryani.jpg', path: '/food-item-details/1' },
    { id: 2, title: 'Mutton Kebab', category: 'Kebabs', price: '₹349', image: '/assets/images/kebab.jpg', path: '/food-item-details/2' },
    { id: 3, title: 'Butter Chicken', category: 'Curries', price: '₹279', image: '/assets/images/curry.jpg', path: '/food-item-details/3' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setIsSearchOpen(false);
      }
      if (accountRef?.current && !accountRef?.current?.contains(event?.target)) {
        setIsAccountMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const storedAuth = localStorage.getItem('isAuthenticated');
    setIsAuthenticated(storedAuth === 'true');
    
    const storedCartCount = localStorage.getItem('cartItemCount');
    setCartItemCount(storedCartCount ? parseInt(storedCartCount) : 0);
  }, []);

  const handleSearchChange = (e) => {
    setSearchQuery(e?.target?.value);
    setIsSearchOpen(e?.target?.value?.length > 0);
  };

  const handleSearchResultClick = (path) => {
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
    setIsAccountMenuOpen(false);
  };

  const filteredResults = searchResults?.filter(item =>
    item?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    item?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const isActivePath = (path) => location?.pathname === path;

  return (
    <>
      <header className="header-nav">
        <div className="header-nav-container">
          <Link to="/menu-dashboard" className="header-logo">
          <div className="flex items-center gap-3">
  <img src="/BHK.png" alt="BHK Logo" className="w-10 h-10 object-contain" />
  <span className="header-logo-text">BHK – Bengaluru Hot Kitchen</span>
</div>
            
          </Link>

          <nav className="header-nav-links">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`header-nav-link ${isActivePath(item?.path) ? 'active' : ''}`}
              >
                <Icon name={item?.icon} size={18} className="mr-2" />
                {item?.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <div className="relative hidden md:block" ref={searchRef}>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search food items..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-64 px-4 py-2 pl-10 pr-4 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <Icon
                  name="Search"
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
              </div>

              {isSearchOpen && filteredResults?.length > 0 && (
                <div className="search-dropdown">
                  <div className="search-dropdown-content">
                    {filteredResults?.map((result) => (
                      <Link
                        key={result?.id}
                        to={result?.path}
                        className="search-result-item"
                        onClick={() => handleSearchResultClick(result?.path)}
                      >
                        <img
                          src={result?.image}
                          alt={result?.title}
                          className="search-result-image"
                          onError={(e) => {
                            e.target.src = '/assets/images/no_image.png';
                          }}
                        />
                        <div className="search-result-info">
                          <div className="search-result-title">{result?.title}</div>
                          <div className="search-result-category">{result?.category}</div>
                        </div>
                        <div className="search-result-price">{result?.price}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              className="header-action-btn md:hidden"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search"
            >
              <Icon name="Search" size={20} />
            </button>

            <Link to="/shopping-cart" className="header-action-btn" aria-label="Shopping cart">
              <Icon name="ShoppingCart" size={20} />
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </Link>

            <div className="relative" ref={accountRef}>
              <button
                className="header-action-btn"
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                aria-label="Account menu"
              >
                <Icon name="User" size={20} />
              </button>

              {isAccountMenuOpen && (
                <div className="account-menu-dropdown">
                  {isAuthenticated ? (
                    <>
                      <Link to="/profile" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                        <Icon name="User" size={18} />
                        My Profile
                      </Link>
                      <Link to="/orders" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                        <Icon name="Package" size={18} />
                        My Orders
                      </Link>
                      <div className="account-menu-divider" />
                      <button className="account-menu-item w-full text-left" onClick={handleLogout}>
                        <Icon name="LogOut" size={18} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                        <Icon name="LogIn" size={18} />
                        Login
                      </Link>
                      <Link to="/register" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                        <Icon name="UserPlus" size={18} />
                        Register
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            <button
              className="header-mobile-toggle"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Icon name="Menu" size={24} />
            </button>
          </div>
        </div>
      </header>
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-container">
            <div className="mobile-menu-header">
              <Link to="/menu-dashboard" className="header-logo" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="header-logo-icon">
                  <Icon name="Utensils" size={24} color="white" />
                </div>
                <span className="header-logo-text">BHK Food</span>
              </Link>
              <button
                className="p-2 rounded-lg text-foreground/80 hover:text-foreground hover:bg-muted"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <Icon name="X" size={24} />
              </button>
            </div>

            <div className="mobile-menu-content">
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Search food items..."
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground"
                />
              </div>

              <div className="space-y-1">
                {navigationItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    className={`mobile-menu-link ${isActivePath(item?.path) ? 'active' : ''}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon name={item?.icon} size={20} />
                    {item?.label}
                  </Link>
                ))}

                <div className="pt-4 pb-2">
                  <div className="text-xs font-semibold text-muted-foreground px-4 mb-2 caption">
                    CATEGORIES
                  </div>
                  {foodCategories?.map((category) => (
                    <Link
                      key={category?.value}
                      to={category?.path}
                      className="mobile-menu-link"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon name="ChefHat" size={20} />
                      <span className="flex-1">{category?.label}</span>
                      <span className="text-xs text-muted-foreground caption">
                        {category?.itemCount} items
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;