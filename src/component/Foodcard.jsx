import React from "react";
import { Star, Plus } from "lucide-react";

export default function Foodcard({ items = [], onAddToCart }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 w-full items-stretch">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-xl transition-all duration-300 group"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            {/* Category Pill */}
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-gray-700 z-10 shadow-sm">
              {item.category}
            </div>
            {/* Fake Rating Pill */}
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 z-10 shadow-sm">
              <Star size={12} className="text-yellow-400" fill="currentColor" />
              4.8
            </div>
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="p-5 flex flex-col justify-between flex-1">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 mb-1">{item.name}</h2>
              <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{item.description}</p>
              <p className="text-xs text-gray-400 mt-2.5 font-medium">
                By {item.vendorName || "Platform Vendor"}
              </p>
              <p className="text-[#F24E05] text-lg font-black mt-2">
                ₦{item.price.toFixed(2)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onAddToCart?.(item)}
              className="mt-4 flex items-center justify-center gap-2 w-full bg-gray-50 hover:bg-[#F24E05] text-gray-700 hover:text-white py-3 px-4 rounded-xl font-bold transition-colors duration-200 active:scale-[0.98]"
            >
              <Plus size={18} /> Add to Cart
            </button>
          </div>
        </div>
      ))}
      {items.length === 0 && (
        <div className="col-span-full text-center text-gray-500 py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200 font-medium">
          No menu items found for this category.
        </div>
      )}
    </div>
  );
}
