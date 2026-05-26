import React from 'react';

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="w-full overflow-x-auto no-scrollbar py-8 mb-4">
      <div className="flex gap-4 px-6 min-w-max mx-auto justify-center">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-8 py-3 text-xs uppercase tracking-widest font-bold transition-all duration-300 border ${
              activeCategory === category
                ? 'bg-brand-brown text-white border-brand-brown shadow-lg'
                : 'bg-transparent text-brand-brown border-brand-gold/30 hover:border-brand-gold'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
