import React, { useState } from 'react';

const RecipeCard = ({ recipe }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      {/* Recipe Card */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col items-center p-4 transition-transform duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
        <img
          src={recipe.imageUrl}
          alt={recipe.name}
          className="w-full h-48 object-cover rounded-md mb-4"
        />
        <h2 className="text-xl font-semibold text-gray-800 text-center">{recipe.name}</h2>
        <p className="text-gray-600 text-center mt-2 text-sm line-clamp-2">
          {recipe.description}
        </p>
        <div className="text-center mt-4 text-xs text-gray-500">
          Posted by <span className="text-blue-500 font-medium">{recipe.posted_by}</span>
        </div>
        <button
          onClick={openModal}
          className="mt-4 bg-yellow-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-yellow-600 transition-colors duration-200"
        >
          See More
        </button>
      </div>

      {/* See More Modal */}
      {isModalOpen && recipe && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-5 rounded shadow-lg w-11/12 md:w-2/3 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-2xl font-semibold">{recipe.name}</h2>
              <button
                onClick={closeModal}
                className="text-gray-500 text-xl font-bold"
              >
                &times;
              </button>
            </div>

            <img
              src={recipe.imageUrl}
              alt={recipe.name}
              className="w-full h-64 object-cover rounded-md mb-4"
            />

            <p className="text-gray-600 mb-2">
              <strong>Description:</strong> {recipe.description}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Ingredients:</strong> {recipe.ingredients}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Steps / Method:</strong> {recipe.method}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Prep Time:</strong> {recipe.prepTime} mins
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Cuisine:</strong> {recipe.cuisine}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Main Ingredient:</strong> {recipe.mainIngredient}
            </p>
            <p className="text-gray-600">
              <strong>Posted by:</strong> <span className="text-blue-500 font-medium">{recipe.posted_by}</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default RecipeCard;
