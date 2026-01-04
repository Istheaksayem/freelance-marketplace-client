/* eslint-disable no-unused-vars */
import React, { use, useState } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import { toast } from 'react-toastify';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Link, useNavigate } from 'react-router';

const auth = getAuth();
const googleProvider = new GoogleAuthProvider();

const Register = () => {
    const { createUser, setUser, updateUser, setLoading } = use(AuthContext);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        setError(""); 
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        
        if (!/[A-Z]/.test(password)) {
            return setError('Password must contain an uppercase letter.');
        }
        if (!/[a-z]/.test(password)) {
            return setError('Password must contain a lowercase letter.');
        }
        if (password.length < 6) {
            return setError('Password must be at least 6 characters long.');
        }

        createUser(email, password)
            .then(result => {
                const user = result.user;
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photo });
                        toast.success("Registration successful!");
                        navigate("/");
                        setLoading(false);
                    })
                    .catch((err) => {
                        setError(err.message);
                    });
            })
            .catch((err) => {
                setError(err.message);
            });
    }

    const handleGoogleSign = () => {
        signInWithPopup(auth, googleProvider)
            .then(result => {
                toast.success('Login successful with Google');
                navigate("/");
                setLoading(false);
            });
    };

    return (
        <div className="flex min-h-screen bg-[#0a0d24] text-white font-sans">
            
            {/* Left side: Registration Form */}
            <div className="w-full md:w-1/2 flex flex-col justify-center px-12 lg:px-24 bg-[#0a0d24]">
                <div className="max-w-md w-full">
                    {/* Back Button */}
                    <button onClick={() => navigate(-1)} className="mb-6 text-gray-400 hover:text-white transition">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </button>

                    <h1 className="text-4xl font-bold mb-4">Register to <span className='text-green-600'> Marketplace</span></h1>
                    <p className="text-gray-400 mb-8">
                        Already have an account? 
                        <Link to="/login" className="text-blue-400 hover:underline ml-1">Login here</Link>
                    </p>

                    <form onSubmit={handleRegister} className="space-y-4">
                        {/* Name Input */}
                        <div className="flex flex-col border-b border-gray-600 focus-within:border-blue-500 transition">
                            <label className="text-sm text-gray-400">Full Name</label>
                            <input
                                name="name"
                                type="text"
                                className="bg-transparent border-none outline-none py-2 text-white"
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        {/* Photo URL Input */}
                        <div className="flex flex-col border-b border-gray-600 focus-within:border-blue-500 transition">
                            <label className="text-sm text-gray-400">Photo URL</label>
                            <input
                                name="photo"
                                type="text"
                                className="bg-transparent border-none outline-none py-2 text-white"
                                placeholder="Paste photo link"
                                required
                            />
                        </div>

                        {/* Email Input */}
                        <div className="flex flex-col border-b border-gray-600 focus-within:border-blue-500 transition">
                            <label className="text-sm text-gray-400">Email Address</label>
                            <input
                                name="email"
                                type="email"
                                className="bg-transparent border-none outline-none py-2 text-white"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        {/* Password Input */}
                        <div className="flex flex-col border-b border-gray-600 focus-within:border-blue-500 transition">
                            <label className="text-sm text-gray-400">Password</label>
                            <input
                                name="password"
                                type="password"
                                className="bg-transparent border-none outline-none py-2 text-white"
                                placeholder="Create a password"
                                required
                            />
                        </div>

                        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-purple-700 to-blue-600 hover:from-purple-600 hover:to-blue-500 text-white font-bold py-3 rounded-full shadow-lg transition duration-300 mt-4"
                        >
                            Register Now
                        </button>
                    </form>

                    <p className='text-center font-bold mt-4 text-gray-500'>Or</p>

                    <div className="mt-4">
                        <button 
                            onClick={handleGoogleSign}
                            className="flex items-center justify-center gap-2 bg-white text-black w-full py-2 rounded-lg font-medium hover:bg-gray-200 transition"
                        >
                            <svg aria-label="Google logo" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                <g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g>
                            </svg>
                            Register with Google
                        </button>
                    </div>
                </div>
            </div>

            {/* Right side: Background Image */}
            <div className="hidden md:block md:w-1/2 bg-cover bg-center relative w-full"
                style={{ backgroundImage: `url('https://i.ibb.co.com/XZCqhpL7/abstract-cybersecurity-concept-design.jpg')` }}>
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0a0d24]"></div>
            </div>
        </div>
    );
};

export default Register;