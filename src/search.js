import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import "./Search.css"; 

const Search = ({ searchTerm, onSearchChange, categories, onCategoryChange }) => {
  const [selectedCategory, setSelectedCategory] = useState("tous");

  const handleSearch = () => {
    onSearchChange(searchTerm);
    onCategoryChange(selectedCategory);
  };

  return (
    <div className="search-bar">
    
      <label>Toutes les catégories :</label>
      <select
        className="search-category"
        value={selectedCategory}
        onChange={(e) => {
          setSelectedCategory(e.target.value);
          onCategoryChange(e.target.value);
        }}
      >
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      
      <input
        type="text"
        className="search-input"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Que recherchez-vous ?"
      />

      
      <button className="search-button" onClick={handleSearch}>
        <FontAwesomeIcon icon={faSearch} /> Rechercher
      </button>
    </div>
  );
};

export default Search;
