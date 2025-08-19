import React from "react";
function FilterBar({ categories, currentCategory, onCategory, search, onSearch }) {
  return (
    <div className="filter-bar">
      <select value={currentCategory} onChange={e => onCategory(e.target.value)}>
        {categories.map(cat => <option key={cat}>{cat}</option>)}
      </select>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => onSearch(e.target.value)}
      />
    </div>
  );
}
export default FilterBar;
