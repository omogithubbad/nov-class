import React from 'react';

export default function Productpage() {
  const product = [
    {
      name: 'iPhone 16 pro max',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
      badge: 'New',
      ratings: 175,
      newPrice: 4000000,
      oldPrice: 45000000,
    },
    {
      name: 'Samsung Galaxy s9',
      image: 'https://skit.ng/wp-content/uploads/2024/11/Untitled-1.webp',
      badge: 'Old',
      ratings: 100,
      newPrice: 700000,
      oldPrice: 950000,
    },
    {
      name: 'Google Pixel 8',
      image: 'https://skit.ng/wp-content/uploads/2025/03/pixel-8.webp',
      badge: 'New',
      ratings: 120,
      newPrice: 640000,
      oldPrice: 800000,
    },
  ];
  return (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      {product.map((p, index) => (
        <div className="bg-white w-80 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden">
          {/* Product Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
              alt="Product"
              className="w-full h-56 object-cover"
            />

            {/* Badge */}
            <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full">
              New
            </span>
          </div>

          {/* Product Info */}
          <div className="p-5">
            <h2 className="text-lg font-semibold text-gray-800">
              iPhone 15 Pro Max
            </h2>

            <p className="text-sm text-gray-500 mt-1">256GB • Space Black</p>

            {/* Rating */}
            <div className="flex items-center mt-3 space-x-1">
              <span className="text-yellow-400">★★★★★</span>
              <span className="text-sm text-gray-500">(120)</span>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-xl font-bold text-gray-900">₦1,350,000</p>
                <p className="text-sm text-gray-400 line-through">₦1,450,000</p>
              </div>

              <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
