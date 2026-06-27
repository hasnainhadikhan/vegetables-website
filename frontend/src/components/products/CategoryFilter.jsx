import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
      {categories.map(category => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`
            px-5 py-2.5 rounded-xl whitespace-nowrap text-sm font-black transition-all duration-200
            ${selectedCategory === category 
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
              : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
