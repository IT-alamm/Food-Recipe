import React from 'react';

const CategoryFilter = ({ categories, activeCategory, onSelectCategory }) => {
  return (
    <div className="w-full overflow-x-auto no-scrollbar py-4">
      <div className="flex items-center gap-3 w-max px-1">
        <button
          onClick={() => onSelectCategory('')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            activeCategory === '' 
              ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(245,158,11,0.5)]' 
              : 'bg-card text-muted-foreground hover:bg-card/80 hover:text-white border border-border'
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category.idCategory}
            onClick={() => onSelectCategory(category.strCategory)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === category.strCategory 
                ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(245,158,11,0.5)]' 
                : 'bg-card text-muted-foreground hover:bg-card/80 hover:text-white border border-border'
            }`}
          >
            {category.strCategory}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
