import React, { useState, useEffect, useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { getRecipes } from './api/recipe.service';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import UserProfilePage from './components/UserProfilePage';
import CreateRecipePage from './components/CreateRecipePage';
import { AuthContext } from './components/AuthContext';
import PersonalizedPlan from './components/PersonalizedPlan';
import LandingPage from './components/LandingPage';

const App = () => {
    const [recipes, setRecipes] = useState([]);
    const [filteredRecipes, setFilteredRecipes] = useState([]);
    const [isSeeMoreOpen, setIsSeeMoreOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchAllRecipes = async () => {
            try {
                const response = await getRecipes();
                setRecipes(response.data);
                setFilteredRecipes(response.data);
            } catch (error) {
                console.error('Failed to fetch recipes:', error);
            }
        };
        fetchAllRecipes();
    }, []);

    const handleSeeMore = (recipe) => {
        setSelectedRecipe(recipe);
        setIsSeeMoreOpen(true);
    };

    const handleEdit = (recipe) => {
        setSelectedRecipe(recipe);
        setIsEditOpen(true);
    };

    const closeSeeMore = () => setIsSeeMoreOpen(false);
    const closeEdit = () => setIsEditOpen(false);

    const handleSearch = (query) => {
        const lowerCaseQuery = query.toLowerCase();
        setFilteredRecipes(recipes.filter(r =>
            r.name.toLowerCase().includes(lowerCaseQuery) ||
            r.description.toLowerCase().includes(lowerCaseQuery) ||
            r.ingredients.toLowerCase().includes(lowerCaseQuery)
        ));
    };

    const SeeMoreModal = () => (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-5 rounded shadow-lg w-11/12 md:w-1/2">
                <div className="flex justify-between items-center mb-3">
                    <h2 className="text-2xl font-semibold">{selectedRecipe?.name}</h2>
                    <button onClick={closeSeeMore} className="text-gray-500 text-xl font-bold">&times;</button>
                </div>
                <img src={selectedRecipe?.imageUrl} alt={selectedRecipe?.name} className="w-full max-h-64 object-cover rounded mb-4" />
                <p className="mb-2">{selectedRecipe?.description}</p>
                <p className="text-sm text-gray-500 mb-4">Prep Time: {selectedRecipe?.prepTime}</p>
                <h4 className="font-semibold mb-1">Ingredients</h4>
                <p>{selectedRecipe?.ingredients}</p>
            </div>
        </div>
    );

    const EditModal = () => (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-5 rounded shadow-lg w-11/12 md:w-1/2">
                <div className="flex justify-between items-center mb-3">
                    <h2 className="text-2xl font-semibold">Edit {selectedRecipe?.name}</h2>
                    <button onClick={closeEdit} className="text-gray-500 text-xl font-bold">&times;</button>
                </div>
                {/* Add your form fields here */}
                <p>Edit form goes here...</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-100 font-inter">
            <Navbar onSearch={handleSearch} />
            <Routes>
                <Route path="/" element={<HomePage recipes={filteredRecipes} onSeeMore={handleSeeMore} onEdit={handleEdit} />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/personalized-plan" element={<PersonalizedPlan />} />
                <Route path="/landing" element={<LandingPage />} />
                <Route path="/profile" element={user ? <UserProfilePage /> : <LoginPage />} />
                <Route path="/create-recipe" element={user ? <CreateRecipePage /> : <LoginPage />} />
            </Routes>
            {isSeeMoreOpen && <SeeMoreModal />}
            {isEditOpen && <EditModal />}
        </div>
    );
};

export default App;
