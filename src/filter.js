import React from "react";

const Filter = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div>
      <label>Toutes les catégories :</label>
      <select value={selectedCategory} onChange={(e) => onCategoryChange(e.target.value)}>
        {categories.map((category, index) => (
          <option key={index} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
