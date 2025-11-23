import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { watchData } from "../data/Watch";
import Card from "../utils/Card";

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the selected watch
  const watch = watchData.find((item) => item.id === parseInt(id));

  // State for quantity
  const [quantity, setQuantity] = useState(1);

  // Similar products (excluding the current product)
  const similarProducts = watchData.filter((item) => item.id !== parseInt(id));

  // Shuffle the array and pick the first 4 items
  const getRandomProducts = (products, count) => {
    return products
      .sort(() => Math.random() - 0.5) // Randomly shuffle
      .slice(0, count); // Take the first 'count' items
  };

  const randomProducts = getRandomProducts(similarProducts, 4);

  if (!watch) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-2xl font-semibold text-red-500">
          Watch not found!
        </h1>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 ml-4 text-white bg-yellow-500 rounded hover:bg-yellow-600"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-10 bg-gray-100">
      {/* Product Details */}
      <div className="grid grid-cols-1 gap-10 p-6 mx-auto bg-white rounded-lg shadow-lg max-w-7xl lg:grid-cols-2">
        <img
          src={watch.image}
          alt={watch.title}
          className="object-cover w-full rounded-lg"
        />
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-800">{watch.title}</h1>
          <p className="text-lg text-gray-600">{watch.description}</p>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-blue-600">
              ${watch.price}
            </span>
            <div className="flex items-center text-yellow-500">
              {Array(Math.floor(watch.rating))
                .fill(0)
                .map((_, index) => (
                  <span key={index}>★</span>
                ))}
              {watch.rating % 1 !== 0 && <span>☆</span>}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {watch.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs text-yellow-500 bg-blue-100 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-lg">
              <button
                onClick={() => setQuantity((prev) => Math.max(prev - 1, 1))}
                className="px-4 py-2 text-lg bg-gray-200 hover:bg-gray-300"
              >
                -
              </button>
              <span className="px-4 py-2">{quantity}</span>
              <button
                onClick={() => setQuantity((prev) => prev + 1)}
                className="px-4 py-2 text-lg bg-gray-200 hover:bg-gray-300"
              >
                +
              </button>
            </div>
            <button
              disabled={!watch.available}
              className={`px-6 py-2 text-white rounded-lg ${
                watch.available
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {watch.available ? (
                <Link to="/payment">Buy Now</Link>
              ) : (
                "Out of Stock"
              )}
            </button>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 text-gray-800 bg-gray-300 rounded hover:bg-gray-400"
          >
            Back to List
          </button>
        </div>
      </div>

      {/* Similar Products */}
      <h2 className="mt-10 mb-6 text-2xl font-bold text-gray-800">
        Similar Products
      </h2>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {randomProducts.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default Details;
