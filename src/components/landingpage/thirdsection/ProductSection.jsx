import React from "react";

// Sample JSON data for products
const products = [
  {
    id: 1,
    name: "Titan X1",
    description:
      "A classic design that never goes out of style. Perfect for formal and casual occasions.",
    image:
      "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw11e7d01c/images/Titan/Catalog/1825SL15_2.jpg?sw=600&sh=600", // Replace with actual image URL
    reverse: false,
  },
  {
    id: 2,
    name: "Rolex Submariner",
    description:
      "A luxury dive watch known for its exceptional quality and timeless appeal.",
    image:
      "https://timeavenue.com/wp-content/uploads/2025/05/m126619lb-0003-1.webp", // Replace with actual image URL
    reverse: true,
  },
];

const ProductSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-screen-xl px-4 mx-auto sm:px-6 lg:px-8">
        {products.map((product) => (
          <div
            key={product.id}
            className={`flex flex-col md:flex-row ${
              product.reverse ? "md:flex-row-reverse" : ""
            } items-center mb-16`}
          >
            {/* Left Side - Image */}
            <div className="mb-8 md:w-1/4 md:mb-0">
              <img
                src={product.image}
                alt={product.name}
                className="object-cover w-full h-auto transition-all duration-300 rounded-lg shadow-lg hover:scale-105"
              />
            </div>

            {/* Right Side - Text */}
            <div className="md:w-3/4 md:pl-12">
              <h2 className="mb-4 text-3xl font-semibold text-gray-800">
                {product.name}
              </h2>
              <p className="mb-6 text-lg text-gray-600">
                {product.description}
              </p>
              <button className="px-6 py-3 text-white transition duration-300 bg-yellow-500 rounded-full hover:bg-yellow-600">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
