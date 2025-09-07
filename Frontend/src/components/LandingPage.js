// LandingPage.js
import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page active-view font-sans text-dark-800">
      <header className="absolute top-0 left-0 right-0 p-6 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-white">NutriMate</h1>
          <button
            onClick={() => navigate("/personalized-plan")}
            className="bg-white text-primary font-semibold py-2 px-5 rounded-lg hover:bg-light transition-all"
          >
            Launch App
          </button>
        </div>
      </header>

      <div className="relative h-screen bg-dark-800 text-white flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=2000"
          className="absolute inset-0 w-full h-full object-cover opacity-78"
          alt="Healthy food background"
        />
        <div className="relative z-10 text-center p-8">
          <h1 className="text-6xl md:text-7xl font-extrabold">
            Your Personal Diet Planner
          </h1>
          <p className="text-xl text-black/100 mt-4 max-w-3xl mx-auto">
            Stop guessing, start living.craft your personalized meal plans
            and recipes to help you achieve your wellness goals effortlessly.
          </p>
          <button
  onClick={() => navigate("/personalized-plan")}
  className="mt-8 bg-primary text-white font-bold py-4 px-8 rounded-full text-lg hover:bg-primary-dark transition-all shadow-xl border border-white/20"
>
  Get Started for Free
</button>

        </div>
      </div>
    </div>
  );
};

export default LandingPage;
