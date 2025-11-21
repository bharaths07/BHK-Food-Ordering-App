import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const searchRef = useRef(null);

  const searchResults = [
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 299,
    image: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd",
    imageAlt: "Aromatic chicken biryani served in traditional copper pot with raita and boiled egg garnish on wooden table",
    link: "/food-item-details/1",
    spiceLevel: 2
  },
  {
    id: 2,
    name: "Mutton Seekh Kebab",
    category: "Kebabs & Starters",
    price: 349,
    image: "https://images.unsplash.com/photo-1720440408650-78a877ec1eb2",
    imageAlt: "Juicy mutton seekh kebabs on metal skewers with mint chutney and onion rings on black slate plate",
    link: "/food-item-details/2",
    spiceLevel: 3
  },
  {
    id: 3,
    name: "Ragi Ball with Chicken Curry",
    category: "Ragi Ball Meals",
    price: 199,
    image: "https://images.unsplash.com/photo-1728413257806-353b5c1ab35d",
    imageAlt: "Traditional ragi ball served with spicy chicken curry and side dishes on banana leaf",
    link: "/food-item-details/3",
    spiceLevel: 3
  },
  {
    id: 4,
    name: "Chicken Tikka Roll",
    category: "Rolls & Rice Bowls",
    price: 179,
    image: "https://images.unsplash.com/photo-1588134431157-1685ee63319c",
    imageAlt: "Grilled chicken tikka wrapped in soft paratha with fresh vegetables and mint sauce",
    link: "/food-item-details/4",
    spiceLevel: 2
  },
  {
    id: 5,
    name: "Butter Chicken",
    category: "Chicken Items",
    price: 279,
    image: "https://images.unsplash.com/photo-1671507136750-05ebd0f97843",
    imageAlt: "Creamy butter chicken curry in traditional copper bowl garnished with cream and coriander leaves",
    link: "/food-item-details/5",
    spiceLevel: 1
  },
  {
    id: 6,
    name: "Hyderabadi Dum Biryani",
    category: "Biryani",
    price: 329,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e0b988c6-1763713361567.png",
    imageAlt: "Authentic Hyderabadi dum biryani with tender meat pieces and fragrant basmati rice in sealed pot",
    link: "/food-item-details/6",
    spiceLevel: 3
  }];


  const filteredResults = searchResults?.filter((item) =>
  item?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
  item?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setIsSearchOpen(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    setSearchQuery(e?.target?.value);
    setIsSearchOpen(e?.target?.value?.length > 0);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!isSearchOpen || filteredResults?.length === 0) return;

    if (e?.key === 'ArrowDown') {
      e?.preventDefault();
      setHighlightedIndex((prev) =>
      prev < filteredResults?.length - 1 ? prev + 1 : prev
      );
    } else if (e?.key === 'ArrowUp') {
      e?.preventDefault();
      setHighlightedIndex((prev) => prev > 0 ? prev - 1 : -1);
    } else if (e?.key === 'Enter' && highlightedIndex >= 0) {
      e?.preventDefault();
      window.location.href = filteredResults?.[highlightedIndex]?.link;
    } else if (e?.key === 'Escape') {
      setIsSearchOpen(false);
      setHighlightedIndex(-1);
    }
  };

  const handleResultClick = () => {
    setSearchQuery('');
    setIsSearchOpen(false);
    setHighlightedIndex(-1);
  };

  return (
    <div className="relative w-full" ref={searchRef}>
      <div className="relative">
        <input
          type="text"
          placeholder="Search for dishes, categories..."
          value={searchQuery}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown}
          className="w-full px-4 py-3 pl-12 pr-4 rounded-xl border border-border bg-background text-foreground text-base focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
          aria-label="Search food items" />

        <Icon
          name="Search"
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

        {searchQuery &&
        <button
          onClick={() => {
            setSearchQuery('');
            setIsSearchOpen(false);
            setHighlightedIndex(-1);
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Clear search">

            <Icon name="X" size={18} />
          </button>
        }
      </div>
      {isSearchOpen && filteredResults?.length > 0 &&
      <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-xl shadow-lg overflow-hidden z-50 max-h-96 overflow-y-auto">
          {filteredResults?.map((result, index) =>
        <Link
          key={result?.id}
          to={result?.link}
          className={`flex items-center gap-4 p-3 hover:bg-muted transition-colors cursor-pointer ${
          index === highlightedIndex ? 'bg-muted' : ''}`
          }
          onClick={handleResultClick}>

              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <Image
              src={result?.image}
              alt={result?.imageAlt}
              className="w-full h-full object-cover" />

              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-foreground truncate">
                    {result?.name}
                  </h4>
                  {result?.spiceLevel &&
              <div className="flex items-center gap-0.5 flex-shrink-0">
                      {[...Array(result?.spiceLevel)]?.map((_, i) =>
                <Icon key={i} name="Flame" size={10} className="text-orange-500" />
                )}
                    </div>
              }
                </div>
                <p className="text-xs text-muted-foreground caption">
                  {result?.category}
                </p>
              </div>
              
              <div className="text-right flex-shrink-0">
                <p className="text-base font-semibold text-primary data-text">
                  ₹{result?.price}
                </p>
              </div>
            </Link>
        )}
        </div>
      }
      {isSearchOpen && searchQuery && filteredResults?.length === 0 &&
      <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-xl shadow-lg p-8 text-center z-50">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-foreground font-medium mb-1">No results found</p>
          <p className="text-sm text-muted-foreground caption">
            Try searching for different dishes or categories
          </p>
        </div>
      }
    </div>);

};

export default SearchBar;