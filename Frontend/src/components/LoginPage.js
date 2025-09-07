import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../api/auth.service';
import { AuthContext } from '../components/AuthContext';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await authService.login(email, password);
            console.log('Login successful:', response.data);

            const { token, username, id, email: userEmail } = response.data;
            if (!token) throw new Error("No token returned from backend");

            login({ username, id, email: userEmail }, token);
            navigate('/');
        } catch (error) {
            console.error('Login failed:', error.response?.data || error.message);
        }
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center bg-dark-800 p-4 overflow-hidden">
            {/* Background Image */}
            <img
                src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2070"
                className="absolute z-0 w-full h-full object-cover"
                alt="Healthy food spread"
            />
            <div className="absolute z-1 inset-0 bg-black/30"></div>

            {/* Form Card */}
            <div className="relative z-10 w-full max-w-md">
                <div className="bg-white/70 backdrop-blur-xl p-10 md:p-14 rounded-2xl shadow-2xl border border-white/20">
                    <div className="text-center mb-8">
                        <div className="inline-block p-3 bg-primary-light rounded-xl mb-4">
                            <i data-lucide="leaf" className="text-primary h-8 w-8"></i>
                        </div>
                        <h2 className="text-2xl font-bold text-dark-900">Sign In</h2>
                    </div>

                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div className="flex items-center space-x-3 p-0 rounded-lg">
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full bg-white text-dark-800 font-medium text-lg focus:outline-none placeholder:text-gray-500 py-3 px-4 rounded-lg shadow-sm"
                            />
                        </div>

                        <div className="flex items-center space-x-3 p-0 rounded-lg">
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-white text-dark-800 font-medium text-lg focus:outline-none placeholder:text-gray-500 py-3 px-4 rounded-lg shadow-sm"
                            />
                        </div>

                        <div className="text-right">
                            <a href="#" className="text-sm font-semibold text-primary hover:underline">
                                Forgot Password?
                            </a>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-300 text-white font-bold py-4 px-8 rounded-lg hover:bg-blue-400 transition-all shadow-lg shadow-blue-200/50 backdrop-blur-sm text-lg"
                        >
                            Continue to Your Journey
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
