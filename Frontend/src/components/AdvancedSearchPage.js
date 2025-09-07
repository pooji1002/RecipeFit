import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';
import axios from 'axios';

const AdvancedSearchPage = () => {
    const [searchParams, setSearchParams] = useState({
        cuisine: '',
        prep_time: '',
        main_ingredient: '',
        type: '',
    });
    const [recipes, setRecipes] = useState([]);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setMessage('Searching for recipes...');
        setRecipes([]);
        try {
            const token = localStorage.getItem('token');
            const queryString = new URLSearchParams(searchParams).toString();
            const response = await axios.get(`http://localhost:8080/api/recipes/search?${queryString}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setRecipes(response.data);
            if (response.data.length === 0) {
                setMessage('No recipes found matching your criteria.');
            } else {
                setMessage('');
            }
        } catch (error) {
            console.error('Advanced search failed:', error);
            setMessage('Failed to perform advanced search. Please check your backend.');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center mb-8">Advanced Recipe Search</h1>
            
            <form onSubmit={handleSearch} className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="mb-4">
                        <label className="block text-gray-700">Cuisine</label>
                        <input
                            type="text"
                            name="cuisine"
                            value={searchParams.cuisine}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-md"
                            placeholder="e.g., Italian, Mexican"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Preparation Time</label>
                        <input
                            type="text"
                            name="prep_time"
                            value={searchParams.prep_time}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-md"
                            placeholder="e.g., 30 min"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Main Ingredient</label>
                        <input
                            type="text"
                            name="main_ingredient"
                            value={searchParams.main_ingredient}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-md"
                            placeholder="e.g., Chicken, Pasta"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Recipe Type</label>
                        <input
                            type="text"
                            name="type"
                            value={searchParams.type}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-md"
                            placeholder="e.g., Dinner, Dessert"
                        />
                    </div>
                </div>
                <button
                    type="submit"
                    className="w-full bg-yellow-500 text-white py-2 mt-4 rounded-md font-semibold hover:bg-yellow-600 transition-colors duration-200"
                >
                    Search Recipes
                </button>
            </form>

            {message && <p className="text-center text-gray-600 mb-4">{message}</p>}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {recipes.length > 0 ? (
                    recipes.map(recipe => (
                        <RecipeCard key={recipe.id} recipe={recipe} onSeeMore={() => {}} />
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-500">
                        {message || "Enter your criteria above to start searching."}
                    </p>
                )}
            </div>
        </div>
    );
};

export default AdvancedSearchPage;
