import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await API.post('accounts/login/', { email, password });
            toast.success('OTP sent to your email!');
            navigate('/verify-otp', { state: { email } });
        } catch (error) {
            toast.error(error.response?.data?.error || 'Login failed. Please check credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow-lg p-5 rounded-4" style={{ width: '400px', backgroundColor: '#fff' }}>
                <h3 className="text-center mb-4 fw-bold text-primary">Company Task System</h3>
                <h5 className="text-center mb-4 text-muted">Sign In</h5>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label fw-medium">Email address</label>
                        <input 
                            type="email" 
                            className="form-control p-2" 
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                        />
                    </div>
                    <div className="mb-4">
                        <label className="form-label fw-medium">Password</label>
                        <input 
                            type="password" 
                            className="form-control p-2" 
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2 fw-bold" disabled={loading}>
                        {loading ? 'Sending OTP...' : 'Login'}
                    </button>
                    <div className="text-center mt-4">
                        <span className="text-muted">Don't have an account? </span>
                        <Link to="/register" className="text-decoration-none fw-bold">Sign Up here</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
