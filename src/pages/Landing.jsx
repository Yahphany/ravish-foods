import React from "react";
import Layout from "../component/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Shield, Truck, Star, Users } from "lucide-react";

export default function Landing() {
  return (
    <Layout>
      <div className="relative pt-28 pb-20 px-6 md:px-20 overflow-hidden bg-gradient-to-br from-orange-50 to-white">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-orange-400/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-yellow-400/10 blur-3xl"></div>
        
        <div className="container mx-auto max-w-7xl relative z-10 flex flex-col-reverse md:flex-row gap-12 items-center">
          {/* Text Content */}
          <div className="w-full md:w-[50%] flex flex-col justify-center text-center md:text-left">
            <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-[#F24E05] text-sm font-bold w-fit mx-auto md:mx-0 mb-6 tracking-wide">
              🚀 #1 Food Delivery in Town
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight text-gray-900 tracking-tight">
              Delicious food <br /> delivered <span className="text-[#F24E05] relative inline-block">
                to your door
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,10 Q50,20 100,10" fill="none" stroke="#F24E05" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Order from the best restaurants in your area. Fresh, fast, and always delicious. Satisfy your cravings in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/menu" className="bg-[#F24E05] hover:bg-[#D94100] text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-1">
                Order Now
              </Link>
              <Link to="/menu" className="bg-white border-2 border-gray-100 hover:border-gray-200 text-gray-700 px-8 py-3.5 rounded-full font-bold transition-all flex items-center justify-center gap-2 group">
                View Menu <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Image Content */}
          <div className="w-full md:w-[50%] flex items-center justify-center relative">
            <div className="relative animate-float">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-yellow-300 rounded-full blur-2xl opacity-20 transform scale-105"></div>
              <img
                className="rounded-[40px] w-full max-w-md h-auto object-cover relative z-10 shadow-2xl border-4 border-white"
                src="https://images.unsplash.com/photo-1644946763226-22c60fcb6635?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjByZXN0YXVyYW50fGVufDF8fHx8MTc3MzY2NzI5N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="food"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 animate-[float_4s_ease-in-out_infinite_reverse]">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <Star fill="currentColor" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Top Rated</p>
                  <p className="font-extrabold text-gray-900">4.9/5 Average</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-8 bg-white border-b border-gray-100 relative z-20 -mt-8 mx-6 md:mx-20 rounded-2xl shadow-lg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-gray-100">
            <div>
              <p className="text-3xl font-black text-gray-900 mb-1">50+</p>
              <p className="text-sm font-semibold text-gray-500">Restaurants</p>
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900 mb-1">5k+</p>
              <p className="text-sm font-semibold text-gray-500">Happy Customers</p>
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900 mb-1">30m</p>
              <p className="text-sm font-semibold text-gray-500">Average Delivery</p>
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900 mb-1">99%</p>
              <p className="text-sm font-semibold text-gray-500">Positive Reviews</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-3xl font-bold text-center">
            Why Choose FoodHub?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Get your food delivered in 30 minutes or less
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Shield className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">
                Fresh ingredients from trusted restaurants
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Truck className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Live Tracking</h3>
              <p className="text-gray-600">Track your order in real-time</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-10 md:px-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-xl md:text-3xl font-bold mb-4">
              Popular Dishes
            </h2>
            <p className="text-gray-600">Check out our most loved items</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[
              {
                name: "Classic Burger",
                price: "₦3,500",
                rating: "4.8",
                image:
                  "https://images.unsplash.com/photo-1625331725309-83e4f3c1373b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc3Mzc2MzM3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                name: "Margherita Pizza",
                price: "₦5,200",
                rating: "4.9",
                image:
                  "https://images.unsplash.com/photo-1667422542005-eb6909ac24c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHNsaWNlJTIwZm9vZHxlbnwxfHx8fDE3NzM3NjE0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                name: "Fresh Sushi",
                price: "₦7,500",
                rating: "4.7",
                image:
                  "https://images.unsplash.com/photo-1764183122524-974ccfb709fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXIlMjBmb29kfGVufDF8fHx8MTc3Mzc0OTE0NXww&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                name: "Creamy Pasta",
                price: "₦4,800",
                rating: "4.6",
                image:
                  "https://images.unsplash.com/photo-1676300184847-4ee4030409c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGRpc2glMjBmb29kfGVufDF8fHx8MTc3MzY5OTI3NHww&ixlib=rb-4.1.0&q=80&w=1080",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 z-10 shadow-sm">
                    <Star size={12} className="text-yellow-400" fill="currentColor" />
                    {item.rating}
                  </div>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-lg mb-1">{item.name}</h3>
                    <p className="text-[#F24E05] font-black">{item.price}</p>
                  </div>
                  <Link to="/menu" className="mt-4 block w-full text-center bg-gray-50 hover:bg-[#F24E05] text-gray-700 hover:text-white py-2.5 rounded-xl font-bold transition-colors">
                    Order Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <Link
              to="/menu"
              className="bg-[#F24E05] hover:bg-[#D94100] flex w-40 justify-center items-center gap-2 py-3.5 rounded-full text-white font-bold transition-all shadow-md hover:shadow-orange-500/20"
            >
              View Full Menu
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
