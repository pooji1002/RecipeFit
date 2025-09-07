import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { createRecipe } from "../api/recipe.service";
import { AuthContext } from "../components/AuthContext";

export default function AddRecipe() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({ name: "", ingredients: "", method: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createRecipe(formData); // token handled inside service
      alert("Recipe added!");
      navigate("/"); // SPA navigation
    } catch (err) {
      console.error("Failed to add recipe:", err);
      alert("Failed to add recipe. Please try again.");
    }
  };

  if (!user) return <p>Please log in to add a recipe.</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Recipe</h2>
      <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
      <textarea name="ingredients" placeholder="Ingredients" value={formData.ingredients} onChange={handleChange} />
      <textarea name="method" placeholder="Method" value={formData.method} onChange={handleChange} />
      <button type="submit">Add</button>
    </form>
  );
}
