import React, { useState } from "react";

// Note: The `axios` library is not available in this environment. 
// We are using the native `fetch` API instead.
const PersonalizedPlan = () => {
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    activityLevel: "",
    fitnessLevel: "",
    primaryGoal: "",
    dietaryPreference: "",
    planType: "diet",
  });

  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPlan("");
    try {
      const response = await fetch("http://localhost:8080/api/generate-plan", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate plan");
      }

      const data = await response.json();
      setPlan(data.plan);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20 w-full max-w-xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-dark-900">
          Personalized Plan
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <input
              type="number"
              name="height"
              placeholder="Height (cm)"
              value={formData.height}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
            <input
              type="number"
              name="weight"
              placeholder="Weight (kg)"
              value={formData.weight}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
            <input
              type="text"
              name="activityLevel"
              placeholder="Activity Level"
              value={formData.activityLevel}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
            <input
              type="number"
              name="fitnessLevel"
              placeholder="Fitness Level (1-5)"
              value={formData.fitnessLevel}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
            <input
              type="text"
              name="primaryGoal"
              placeholder="Primary Goal"
              value={formData.primaryGoal}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
            <input
              type="text"
              name="dietaryPreference"
              placeholder="Dietary Preference (optional)"
              value={formData.dietaryPreference}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
            />
            <select
              name="planType"
              value={formData.planType}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
            >
              <option value="diet">Diet Plan</option>
              <option value="workout">Workout Plan</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-300 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-400 transition-all shadow-lg shadow-blue-200/50 backdrop-blur-sm mt-4"
          >
            {loading ? "Generating..." : "Generate Plan"}
          </button>
        </form>

        {error && <p className="text-red-500 mt-4">{error}</p>}

        {plan && (
          <div className="mt-6 p-4 bg-white border rounded-lg whitespace-pre-line">
            {plan}
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalizedPlan;
