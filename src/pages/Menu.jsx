import React, { useMemo, useState, useContext } from "react";
import Foodcard from "../component/Foodcard";
import { MenuContext } from "../context/MenuContext";
import Layout from "../component/Layout";
import { CartContext } from "../context/CartContext";
import { Search, SlidersHorizontal } from "lucide-react";

export default function Menu() {
  const { addToCart } = useContext(CartContext);
  const { menuItems } = useContext(MenuContext);

  const categories = [
    "All",
    "Rice Dishes",
    "Soups & Stews",
    "Swallow",
    "Snacks & Pastries",
    "Grills & Proteins",
    "Porridges & Legumes",
    "Sides & Breakfast",
    "Beverages",
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default"); // default, price-asc, price-desc, name-asc

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  const filteredItems = useMemo(() => {
    let result = [...menuItems];

    // Filter by category
    if (activeCategory !== "All") {
      result = result.filter((item) => item.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim() !== "") {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(lowerQuery) ||
          (item.description && item.description.toLowerCase().includes(lowerQuery))
      );
    }

    // Sort items
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // default: sort by ID or keep original order
      result.sort((a, b) => String(a.id).localeCompare(String(b.id)));
    }

    return result;
  }, [menuItems, activeCategory, searchQuery, sortBy]);

  return (
    <Layout>
      <div className="py-24 min-h-screen px-4 sm:px-6 md:px-10 lg:px-20 bg-[#FDF5ED]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-bold text-4xl text-gray-900 tracking-tight">
              Our Menu
            </h1>
            <p className="text-gray-600 mt-2 text-md">
              Choose from our delicious selection of authentic dishes
            </p>
          </div>

          {/* Search and Sort Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Search for dishes, ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-[#F24E05] transition-all shadow-sm placeholder:text-gray-400"
              />
            </div>
            
            <div className="relative min-w-[200px]">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <SlidersHorizontal size={18} />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 pl-11 pr-10 text-sm focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-[#F24E05] transition-all shadow-sm appearance-none font-medium text-gray-700 cursor-pointer"
              >
                <option value="default">Sort by: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
              {/* Custom arrow for select */}
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* Category Badges Filter Bar */}
          <div className="h-fit w-full bg-white shadow-sm border border-gray-100 flex flex-wrap justify-center gap-2 rounded-2xl md:rounded-full mb-10 p-2">
            {categories.map((category, index) => (
              <button
                key={index}
                type="button"
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? "bg-[#F24E05] text-white shadow-md shadow-orange-500/20 scale-[1.03]"
                    : "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
                onClick={() => handleCategoryClick(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="w-full">
            <Foodcard items={filteredItems} onAddToCart={addToCart} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
