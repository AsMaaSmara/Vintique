import React from "react";
import { Link } from "react-router-dom";

const Card = ({
  id,
  image,
  title,
  description,
  price,
  rating,
  tags,
  available,
}) => {
  return (
    <div className="overflow-hidden transition-shadow duration-300 bg-white shadow-lg rounded-xl hover:shadow-xl">
      <div className="relative">
        <img src={image} alt={title} className="object-cover w-full h-52" />
        {!available && (
          <div className="absolute px-3 py-1 text-xs font-semibold text-white uppercase bg-red-600 rounded-full top-2 left-2">
            Out of Stock
          </div>
        )}
      </div>
      <div className="p-2">
        <h2 className="mb-1 text-lg font-semibold text-gray-800">{title}</h2>
        <p className="mb-2 text-xs text-gray-600 line-clamp-3">{description}</p>
        <div className="flex items-center justify-between mb-2">
          <span className="text-lg font-bold text-yellow-500">${price}</span>
          <div className="flex items-center text-yellow-500">
            {Array(Math.floor(rating))
              .fill(0)
              .map((_, index) => (
                <span key={index}>★</span>
              ))}
            {rating % 1 !== 0 && <span>☆</span>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-blue-100 text-yellow-500 p-1 text-[10px] rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="w-full p-2 pb-4">
        <Link to={`/watches/details/${id}`}>
          <button className="w-full p-3 text-xs text-white transition duration-300 bg-yellow-500 rounded-full hover:bg-yellow-600">
            Show Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Card;
