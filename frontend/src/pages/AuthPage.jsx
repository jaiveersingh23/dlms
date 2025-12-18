import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, User } from 'lucide-react';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        role: 'LAB_TECH' // Hardcoded for Staff Portal
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                const res = await axios.post('http://localhost:8080/auth/login', {
                    email: formData.email,
                    password: formData.password
                });
                localStorage.setItem('token', res.data.token);

                if (res.data.user) {
                    localStorage.setItem('user', JSON.stringify(res.data.user));
                    navigate('/dashboard/lab');
                }
            } else {
                await axios.post('http://localhost:8080/auth/register', formData);
                alert('Staff Registration successful! Please login.');
                setIsLogin(true);
            }
        } catch (err) {
            alert("Action Failed: " + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div className="flex justify-center items-center" style={{ minHeight: '80vh' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
                <h2 className="text-center mb-2 text-2xl font-bold gradient-text">
                    {isLogin ? 'Staff Portal Login' : 'Staff Registration'}
                </h2>
                <p className="text-center text-muted mb-8 simple-text">
                    {isLogin ? 'Access the Laboratory Management System' : 'Create a new staff account'}
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {!isLogin && (
                        <div className="flex gap-2">
                            <div className="input-group flex-1">
                                <User size={18} className="input-icon" />
                                <input
                                    className="input-field pl-10"
                                    placeholder="First Name"
                                    required
                                    onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                />
                            </div>
                            <div className="input-group flex-1">
                                <User size={18} className="input-icon" />
                                <input
                                    className="input-field pl-10"
                                    placeholder="Last Name"
                                    required
                                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    <div className="input-group">
                        <Mail size={18} className="input-icon" />
                        <input
                            className="input-field pl-10"
                            placeholder="Email Address"
                            type="email"
                            required
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div className="input-group">
                        <Lock size={18} className="input-icon" />
                        <input
                            className="input-field pl-10"
                            placeholder="Password"
                            type="password"
                            required
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-full mt-2">
                        {isLogin ? 'Sign In' : 'Register Staff'}
                    </button>
                </form>

                <div className="text-center mt-6">
                    <button
                        className="text-sm text-primary hover:underline bg-transparent border-none cursor-pointer"
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? "Need an account? Register" : "Have an account? Login"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
