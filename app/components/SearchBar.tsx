'use client';

import { Search, Filter, X } from 'lucide-react';
import { useState } from 'react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function SearchBar({ searchTerm, onSearchChange }: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="max-w-2xl mx-auto">
      <div className={`relative transition-all duration-500 ${isFocused ? 'scale-105' : 'scale-100'}`}>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className={`w-5 h-5 transition-colors duration-300 ${
              isFocused ? 'text-green-600' : 'text-gray-400'
            }`} />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search for organic products..."
            className={`w-full pl-12 pr-20 py-4 bg-white/80 backdrop-blur-sm border-2 rounded-2xl text-lg font-medium transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-500/20 ${
              isFocused 
                ? 'border-green-500 bg-white shadow-xl' 
                : 'border-gray-200 hover:border-green-300 hover:bg-white'
            }`}
          />
          
          {/* Clear Button */}
          {searchTerm && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-16 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-300"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          
          {/* Filter Button */}
          <button className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-green-600 transition-colors duration-300">
            <Filter className="w-5 h-5" />
          </button>
        </div>
        
        {/* Search Suggestions */}
        {isFocused && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-10">
            <div className="text-sm text-gray-500 mb-3">Popular searches:</div>
            <div className="flex flex-wrap gap-2">
              {['Organic Honey', 'Manuka', 'Wildflower', 'Clover', 'Premium'].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => onSearchChange(suggestion)}
                  className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors duration-300"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Search Stats */}
      {searchTerm && (
        <div className="text-center mt-4">
          <span className="text-sm text-gray-600">
            Found {searchTerm ? 'products matching' : 'all products'} "{searchTerm}"
          </span>
        </div>
      )}
    </div>
  );
}