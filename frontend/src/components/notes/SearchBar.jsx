import React from "react";
import { Search } from "lucide-react";

function SearchBar({
  value,
  onChange,
  placeholder = "Search notes..."
}) {
  return (
    <div className="search-bar">

      <Search
        size={18}
        className="search-icon"
      />

      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

    </div>
  );
}

export default SearchBar;