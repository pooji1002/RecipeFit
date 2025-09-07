import React, { useState } from 'react';

const RecipeForm = ({ onSubmit, formTitle, initialData = {} }) => {
    const [formData, setFormData] = useState({
        name: initialData.name || '',
        description: initialData.description || '',
        ingredients: initialData.ingredients || '',
        method: initialData.method || '',
        type: initialData.type || '',
        prepTime: initialData.prepTime || '',
        cuisine: initialData.cuisine || '',
        mainIngredient: initialData.mainIngredient || '',
        imageUrl: initialData.imageUrl || '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-center">{formTitle}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="name"
                    placeholder="Recipe Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />
                <textarea
                    name="ingredients"
                    placeholder="Ingredients (comma separated)"
                    value={formData.ingredients}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />
                <textarea
                    name="method"
                    placeholder="Method / Steps"
                    value={formData.method}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />
                <input
                    type="text"
                    name="type"
                    placeholder="Type (e.g., Dessert, Main Course)"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />
                <input
                    type="text"
                    name="prepTime"
                    placeholder="Preparation Time (e.g., 30 mins)"
                    value={formData.prepTime}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />
                <input
                    type="text"
                    name="cuisine"
                    placeholder="Cuisine (e.g., Italian, Indian)"
                    value={formData.cuisine}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />
                <input
                    type="text"
                    name="mainIngredient"
                    placeholder="Main Ingredient"
                    value={formData.mainIngredient}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded"
                />
                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                />
                <button type="submit" className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
                    Submit
                </button>
            </form>
        </div>
    );
};

export default RecipeForm;
