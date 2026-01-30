import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="glass w-full max-w-xl mx-auto flex items-center px-4 py-2 mb-8 animate-fade-in"
    >
      <Search className="text-slate-400 mr-3" size={20} />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a city..."
        className="w-full bg-transparent border-none outline-none py-2 text-lg text-white placeholder-slate-500 font-medium"
      />
      {query && (
        <button 
          type="button" 
          onClick={() => setQuery('')}
          className="p-1 hover:bg-white/10 rounded-full transition-colors"
        >
          <X size={18} className="text-slate-400" />
        </button>
      )}
      <button 
        type="submit"
        className="ml-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20 active:scale-95"
      >
        Search
      </button>
    </form>
  );
}
