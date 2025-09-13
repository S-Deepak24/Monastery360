import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ onSearch, onSuggestionSelect }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  const mockSuggestions = [
    { id: 1, text: 'Rumtek Monastery virtual tour', type: 'monastery', icon: 'Mountain' },
    { id: 2, text: 'Morning prayer ceremony', type: 'ceremony', icon: 'Sun' },
    { id: 3, text: 'Guided meditation session', type: 'meditation', icon: 'Heart' },
    { id: 4, text: 'Pemayangtse architecture', type: 'monastery', icon: 'Building' },
    { id: 5, text: 'Tibetan chanting live stream', type: 'live', icon: 'Radio' },
    { id: 6, text: 'Buddhist philosophy teachings', type: 'wisdom', icon: 'BookOpen' },
    { id: 7, text: 'Enchey Monastery history', type: 'monastery', icon: 'Clock' },
    { id: 8, text: 'Mindfulness meditation', type: 'meditation', icon: 'Zap' }
  ];

  const recentSearches = [
    'Rumtek virtual tour',
    'Morning prayers',
    'Meditation garden',
    'Sacred ceremonies'
  ];

  useEffect(() => {
    if (query?.length > 0) {
      const filtered = mockSuggestions?.filter(suggestion =>
        suggestion?.text?.toLowerCase()?.includes(query?.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
      setSelectedIndex(-1);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query]);

  const handleInputChange = (e) => {
    setQuery(e?.target?.value);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions) return;

    switch (e?.key) {
      case 'ArrowDown':
        e?.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions?.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e?.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e?.preventDefault();
        if (selectedIndex >= 0) {
          handleSuggestionClick(suggestions?.[selectedIndex]);
        } else if (query?.trim()) {
          handleSearch();
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        inputRef?.current?.blur();
        break;
    }
  };

  const handleSearch = () => {
    if (query?.trim()) {
      onSearch(query?.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion?.text);
    setShowSuggestions(false);
    onSuggestionSelect(suggestion);
  };

  const handleRecentSearchClick = (search) => {
    setQuery(search);
    onSearch(search);
    setShowSuggestions(false);
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef?.current?.focus();
  };

  const getTypeColor = (type) => {
    const colors = {
      monastery: 'text-primary',
      ceremony: 'text-accent',
      meditation: 'text-success',
      live: 'text-error',
      wisdom: 'text-warning'
    };
    return colors?.[type] || 'text-muted-foreground';
  };

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative">
        <Input
          ref={inputRef}
          type="search"
          placeholder="Search monasteries, ceremonies, meditations..."
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="pl-12 pr-12 h-12 text-base"
        />
        
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          <Icon name="Search" size={20} className="text-muted-foreground" />
        </div>

        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-muted monastery-transition"
          >
            <Icon name="X" size={16} className="text-muted-foreground" />
          </button>
        )}
      </div>
      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg monastery-shadow z-50 max-h-80 overflow-y-auto"
        >
          {suggestions?.length > 0 ? (
            <div className="py-2">
              <div className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Suggestions
              </div>
              {suggestions?.map((suggestion, index) => (
                <button
                  key={suggestion?.id}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 text-left monastery-transition hover:bg-muted ${
                    index === selectedIndex ? 'bg-muted' : ''
                  }`}
                >
                  <Icon 
                    name={suggestion?.icon} 
                    size={16} 
                    className={getTypeColor(suggestion?.type)} 
                  />
                  <span className="text-popover-foreground">{suggestion?.text}</span>
                  <span className="ml-auto text-xs text-muted-foreground capitalize">
                    {suggestion?.type}
                  </span>
                </button>
              ))}
            </div>
          ) : query?.length > 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              <Icon name="Search" size={24} className="mx-auto mb-2 opacity-50" />
              <p>No results found for "{query}"</p>
              <p className="text-sm mt-1">Try searching for monasteries, ceremonies, or meditation</p>
            </div>
          ) : null}

          {/* Recent Searches */}
          {query?.length === 0 && recentSearches?.length > 0 && (
            <div className="py-2 border-t border-border">
              <div className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Recent Searches
              </div>
              {recentSearches?.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleRecentSearchClick(search)}
                  className="w-full flex items-center space-x-3 px-3 py-2 text-left monastery-transition hover:bg-muted"
                >
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span className="text-popover-foreground">{search}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;