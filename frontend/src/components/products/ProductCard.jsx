import React from 'react';
import { useCart } from '../../hooks/useCart';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const ProductCard = ({ product, pricingMode = 'retail' }) => {
  const { addToCart } = useCart();

  const isWholesale = pricingMode === 'wholesale';
  const price = isWholesale ? product.wholesalePrice : product.retailPrice;
  const moq = isWholesale ? product.moq : 1;
  const oldPrice = isWholesale ? product.wholesaleOldPrice : product.retailOldPrice;

  return (
    <div className="group bg-white rounded-[1.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col p-5">
      {/* Top Section: Icon and In Stock Label */}
      <div className="flex justify-between items-start mb-2">
        <div className="w-16 h-16 flex items-center justify-center bg-slate-50 rounded-xl group-hover:bg-emerald-50 transition-colors text-4xl">
          {product.icon || '🍎'}
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full self-start">
          In Stock
        </span>
      </div>

      {/* Product Info */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-900 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-[11px] font-medium text-slate-400">
          {product.category} • {isWholesale ? `MOQ ${product.moq} kg` : '1 unit'}
        </p>
        {product.tagline && (
          <p className="text-[11px] font-bold text-amber-600 mt-1">{product.tagline}</p>
        )}
      </div>

      {/* Pricing - Compact layout with divider */}
      <div className="mt-auto pt-4 border-t border-slate-50 flex items-end justify-between mb-4">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-black text-slate-900">
            ₹{price}
          </span>
          <span className="text-xs font-bold text-slate-400">/kg</span>
        </div>
        {oldPrice && (
          <span className="text-xs text-slate-300 line-through font-bold mb-1">
            ₹{oldPrice}
          </span>
        )}
      </div>

      {/* Action Button */}
      <Button 
        onClick={() => addToCart({ ...product, price, moq })}
        className="w-full py-3 rounded-full text-sm font-black shadow-none"
      >
        Add {moq} kg
      </Button>
    </div>
  );
};

export default ProductCard;
