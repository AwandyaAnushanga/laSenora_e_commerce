import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Mock Auth logic for now
    const navigate = useNavigate();
    const location = useLocation();

    const submitHandler = (e) => {
        e.preventDefault();
        // Here we would call login API
        alert('Login Successful (Mock)');
        navigate(location.search ? location.search.split('=')[1] : '/');
    };

    return (
        <div className="container mx-auto px-4 py-16 flex justify-center">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md border border-gray-100">
                <h1 className="text-3xl font-serif font-bold text-primary mb-6 text-center">Sign In</h1>
                <form onSubmit={submitHandler} className="space-y-6">
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary focus:outline-none"
                        />
                    </div>
                    <button type="submit" className="w-full btn-primary bg-primary text-white hover:bg-black py-3 rounded">
                        Sign In
                    </button>
                    <div className="text-center text-sm text-gray-500 mt-4">
                        New Customer? <Link to="/register" className="text-primary hover:underline">Register</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
