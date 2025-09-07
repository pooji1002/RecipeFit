import React, { useState, useEffect, useContext } from 'react';
import RecipeCard from '../components/RecipeCard';
import { getUserRecipes, deleteRecipe, updateRecipe } from '../api/recipe.service';
import { AuthContext } from '../components/AuthContext';

const UserProfilePage = () => {
    const [recipes, setRecipes] = useState([]);
    const [message, setMessage] = useState('');
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [isSeeMoreOpen, setIsSeeMoreOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const { user, token } = useContext(AuthContext);

    const fetchUserRecipes = async () => {
        if (!user || !token) {
            setMessage('Please log in to view your recipes.');
            return;
        }
        try {
            const response = await getUserRecipes(user.id);
            setRecipes(response.data);
            setMessage('');
        } catch (error) {
            console.error('Failed to fetch user recipes:', error);
            setMessage('Failed to load your recipes.');
        }
    };

    useEffect(() => {
        fetchUserRecipes();
    }, [user, token]);

    const handleDelete = async (recipeId) => {
        try {
            await deleteRecipe(recipeId, token);
            setMessage('Recipe deleted successfully!');
            fetchUserRecipes();
        } catch (error) {
            console.error('Failed to delete recipe:', error);
            setMessage('Failed to delete recipe.');
        }
    };

    const handleSeeMore = (recipe) => {
        setSelectedRecipe(recipe);
        setIsSeeMoreOpen(true);
    };

    const handleEdit = (recipe) => {
        setSelectedRecipe(recipe);
        setIsEditOpen(true);
    };

    const closeSeeMore = () => setIsSeeMoreOpen(false);
    const closeEdit = () => {
        setIsEditOpen(false);
        setSelectedRecipe(null);
    };

    // Handle form submission for edit
    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateRecipe(selectedRecipe.id, selectedRecipe, token);
            setMessage('Recipe updated successfully!');
            closeEdit();
            fetchUserRecipes();
        } catch (error) {
            console.error('Failed to update recipe:', error);
            setMessage('Failed to update recipe.');
        }
    };

    return (
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">My Recipes</h1>
            
            {message && <p className="text-center text-red-500 mb-4">{message}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {recipes.length > 0 ? (
                    recipes.map(recipe => (
                        <div key={recipe.id} className="relative group">
                            <RecipeCard recipe={recipe} onSeeMore={() => handleSeeMore(recipe)} />
                            <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleEdit(recipe)}
                                    className="bg-blue-500 text-white p-2 rounded-full shadow-md hover:bg-blue-600"
                                >
                                    ✏️
                                </button>
                                <button
                                    onClick={() => handleDelete(recipe.id)}
                                    className="bg-red-500 text-white p-2 rounded-full shadow-md hover:bg-red-600"
                                >
                                    🗑
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-500">
                        You haven't posted any recipes yet.
                    </p>
                )}
            </div>

            {/* See More Modal */}
            {isSeeMoreOpen && selectedRecipe && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-5 rounded shadow-lg w-11/12 md:w-1/2">
                        <div className="flex justify-between items-center mb-3">
                            <h2 className="text-2xl font-semibold">{selectedRecipe.name}</h2>
                            <button onClick={closeSeeMore} className="text-gray-500 text-xl font-bold">&times;</button>
                        </div>
                        <img src={selectedRecipe.imageUrl} alt={selectedRecipe.name} className="w-full max-h-64 object-cover rounded mb-4" />
                        <p className="mb-2">{selectedRecipe.description}</p>
                        <p className="text-sm text-gray-500 mb-4">Prep Time: {selectedRecipe.prepTime} mins</p>
                        <h4 className="font-semibold mb-1">Ingredients</h4>
                        <p>{selectedRecipe.ingredients}</p>
                    </div>
                </div>
            )}

         {/* Edit Modal */}
{isEditOpen && selectedRecipe && (
  <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-5 rounded shadow-lg w-11/12 md:w-1/2">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-2xl font-semibold">Edit Recipe</h2>
        <button onClick={closeEdit} className="text-gray-500 text-xl font-bold">&times;</button>
      </div>
      <form onSubmit={handleEditSubmit} className="space-y-4">
        <input
          type="text"
          value={selectedRecipe.name}
          onChange={(e) => setSelectedRecipe({ ...selectedRecipe, name: e.target.value })}
          placeholder="Recipe Name"
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          value={selectedRecipe.description}
          onChange={(e) => setSelectedRecipe({ ...selectedRecipe, description: e.target.value })}
          placeholder="Description"
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          value={selectedRecipe.ingredients}
          onChange={(e) => setSelectedRecipe({ ...selectedRecipe, ingredients: e.target.value })}
          placeholder="Ingredients"
          className="w-full border p-2 rounded"
          required
        />

        {/* ✅ Added field for Method / Steps */}
        <textarea
          value={selectedRecipe.method}
          onChange={(e) => setSelectedRecipe({ ...selectedRecipe, method: e.target.value })}
          placeholder="Steps / Method"
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="number"
          value={selectedRecipe.prepTime}
          onChange={(e) => setSelectedRecipe({ ...selectedRecipe, prepTime: e.target.value })}
          placeholder="Prep Time (mins)"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          value={selectedRecipe.cuisine}
          onChange={(e) => setSelectedRecipe({ ...selectedRecipe, cuisine: e.target.value })}
          placeholder="Cuisine"
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          value={selectedRecipe.mainIngredient}
          onChange={(e) => setSelectedRecipe({ ...selectedRecipe, mainIngredient: e.target.value })}
          placeholder="Main Ingredient"
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          value={selectedRecipe.imageUrl}
          onChange={(e) => setSelectedRecipe({ ...selectedRecipe, imageUrl: e.target.value })}
          placeholder="Image URL"
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-6 rounded-full font-semibold hover:bg-blue-600 transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  </div>
)}

        </main>
    );
};

export default UserProfilePage;
