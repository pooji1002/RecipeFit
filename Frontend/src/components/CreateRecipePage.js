import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeForm from '../components/RecipeForm';
import { createRecipe } from '../api/recipe.service';
import { AuthContext } from '../components/AuthContext';

const CreateRecipePage = () => {
  const navigate = useNavigate();
  const { user, token } = useContext(AuthContext);

  useEffect(() => {
    if (!user || !token) {
      navigate('/login'); // Redirect to login if not authenticated
    }
  }, [user, token, navigate]);

  const handleSubmit = async (formData) => {
    if (!token) {
      console.error('No authentication token found.');
      return;
    }

    try {
      const formattedData = {
        ...formData,
        prepTime: formData.prepTime || formData.prep_time,
        mainIngredient: formData.mainIngredient || formData.main_ingredient,
        imageUrl: formData.imageUrl || formData.image_url,
        posted_by: user?.username,
        userId: user?.id
      };

      const response = await createRecipe(formattedData);
      console.log('✅ Recipe created successfully:', response.data);
      navigate('/profile'); // Redirect after creation
    } catch (error) {
      console.error('❌ Failed to create recipe:', error.response?.data || error.message);
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <RecipeForm onSubmit={handleSubmit} formTitle="Create New Recipe" />
    </main>
  );
};

export default CreateRecipePage;
