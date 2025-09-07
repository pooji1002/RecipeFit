import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';

const HomePage = ({ recipes, onSeeMore, onEdit }) => {
    const [filteredRecipes, setFilteredRecipes] = useState(recipes);
    const [filters, setFilters] = useState({
        search: '',
        cuisine: '',
        type: '',
        prepTime: '',
        mainIngredient: ''
    });

    useEffect(() => {
        filterRecipes();
    }, [recipes, filters]);

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const filterRecipes = () => {
        let result = recipes;

        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            result = result.filter(r =>
                r.name.toLowerCase().includes(searchLower) ||
                r.description.toLowerCase().includes(searchLower) ||
                r.ingredients.toLowerCase().includes(searchLower)
            );
        }

        if (filters.cuisine) result = result.filter(r => r.cuisine.toLowerCase().includes(filters.cuisine.toLowerCase()));
        if (filters.type) result = result.filter(r => r.type.toLowerCase().includes(filters.type.toLowerCase()));
        if (filters.prepTime) result = result.filter(r => r.prepTime.toString().toLowerCase().includes(filters.prepTime.toLowerCase()));
        if (filters.mainIngredient) result = result.filter(r => r.mainIngredient.toLowerCase().includes(filters.mainIngredient.toLowerCase()));

        setFilteredRecipes(result);
    };

    return (
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Discover Delicious Recipes</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                {Object.keys(filters).map(key => (
                    <input
                        key={key}
                        type="text"
                        name={key}
                        placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                        value={filters[key]}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    />
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredRecipes.length > 0 ? (
                    filteredRecipes.map(recipe => (
                        <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                            onSeeMore={onSeeMore}
                            onEdit={onEdit}
                        />
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-500">
                        No recipes found matching your criteria.
                    </p>
                )}
            </div>
        </main>
    );
};

export default HomePage;
