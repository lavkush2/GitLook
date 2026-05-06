import { Search } from 'lucide-react';
import React, { useState } from 'react';

export default function SearchBar({ onSearch, isLoading }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      onSearch(username.trim());
    }
  };

  return (
    <form id="search-form" onSubmit={handleSubmit} className="relative w-full max-w-xl">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="w-4 h-4 text-[var(--muted)]" />
        </div>
        <input
          id="search-input"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Search repositories..."
          className="block w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-hidden focus:border-[var(--accent)] transition-colors"
          disabled={isLoading}
        />
      </div>
    </form>
  );
}
