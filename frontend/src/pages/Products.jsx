import React, { useState } from 'react';
import ProductCard from '../components/products/ProductCard';
import CategoryFilter from '../components/products/CategoryFilter';
import SearchBar from '../components/products/SearchBar';
import Button from '../components/ui/Button';

const Products = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [pricingMode, setPricingMode] = useState('wholesale'); // Default to wholesale as per image

  const categories = ['All', 'Vegetables', 'Leafy Greens', 'Fruits', 'Grains & Pulses', 'Spices', 'Dairy & Eggs'];
  
  const allProducts = [
    { 
      id: 1, 
      name: 'Potato', 
      retailPrice: 32, 
      retailOldPrice: 40,
      wholesalePrice: 22, 
      wholesaleOldPrice: 32,
      icon: '🥔', 
      category: 'Vegetables', 
      moq: 10,
      inStock: true 
    },
    { 
      id: 2, 
      name: 'Red Onion', 
      retailPrice: 40, 
      retailOldPrice: 50,
      wholesalePrice: 28, 
      wholesaleOldPrice: 40,
      icon: '🧅', 
      category: 'Vegetables', 
      moq: 10,
      tagline: 'Daily mandi price',
      inStock: true 
    },
    { 
      id: 3, 
      name: 'Tomato', 
      retailPrice: 52, 
      retailOldPrice: 65,
      wholesalePrice: 34, 
      wholesaleOldPrice: 52,
      icon: '🍅', 
      category: 'Vegetables', 
      moq: 5,
      tagline: 'Grade A',
      inStock: true 
    },
    { 
      id: 4, 
      name: 'Spinach', 
      retailPrice: 25, 
      retailOldPrice: 30,
      wholesalePrice: 15, 
      wholesaleOldPrice: 25,
      icon: '🥬', 
      category: 'Leafy Greens', 
      moq: 2,
      inStock: true 
    },
    { 
      id: 5, 
      name: 'Carrot', 
      retailPrice: 45, 
      retailOldPrice: 55,
      wholesalePrice: 30, 
      wholesaleOldPrice: 45,
      icon: '🥕', 
      category: 'Vegetables', 
      moq: 5,
      inStock: true 
    },
    { 
      id: 6, 
      name: 'Cauliflower', 
      retailPrice: 60, 
      retailOldPrice: 75,
      wholesalePrice: 40, 
      wholesaleOldPrice: 60,
      icon: '🥦', 
      category: 'Vegetables', 
      moq: 3,
      inStock: true 
    },
  ];

  const filteredProducts = allProducts.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#f7f9f2] pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header Section */}
        <div className="mb-12 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            Today's <span className="text-[#3d633d]">catalog</span>
          </h1>
          <p className="text-xl font-bold text-slate-800 mb-4">
            Fresh in, fairly priced.
          </p>
          <p className="text-slate-500 font-medium leading-relaxed">
            Prices refresh every morning at 5 AM after mandi. Add items to your order list and we'll route it to your account manager.
          </p>
        </div>
        
        {/* Search and Toggle Header */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
          <div className="flex-1 w-full bg-white rounded-full shadow-sm border border-slate-100 flex items-center px-6 py-1">
            <svg className="w-5 h-5 text-slate-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search potato, dal, rice..."
              className="w-full bg-transparent border-none py-3 outline-none font-medium text-slate-700 placeholder:text-slate-400"
            />
          </div>
          
          <div className="flex bg-white rounded-full p-1 border border-slate-100 shadow-sm">
            <button 
              onClick={() => setPricingMode('wholesale')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${pricingMode === 'wholesale' ? 'bg-[#3d633d] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Wholesale pricing
            </button>
            <button 
              onClick={() => setPricingMode('retail')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${pricingMode === 'retail' ? 'bg-[#3d633d] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Retail pricing
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-10 overflow-x-auto no-scrollbar py-2">
          <div className="flex items-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`
                  px-6 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all
                  ${category === cat 
                    ? 'bg-[#3d633d] text-white' 
                    : 'bg-white text-slate-600 border border-slate-100 shadow-sm hover:bg-slate-50'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} pricingMode={pricingMode} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl shadow-sm">🔍</div>
            <h3 className="text-xl font-black text-slate-800">No products found</h3>
            <p className="text-slate-500 font-medium">Try searching for something else</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
