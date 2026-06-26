import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto relative group">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a recipe (e.g., Chicken, Pasta)..."
        className="w-full bg-card/50 border border-border text-foreground placeholder:text-muted-foreground rounded-full py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 shadow-sm"
      />
      <button 
        type="submit"
        className="absolute inset-y-2 right-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 rounded-full font-medium transition-colors"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
