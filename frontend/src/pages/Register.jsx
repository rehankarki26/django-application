import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../services/api';

const Register = () => {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'EMPLOYEE'
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        // Validations
        if (formData.password.length < 6) {
            return toast.error("Password must be at least 6 characters long.");
        }
        if (formData.password !== formData.confirmPassword) {
            return toast.error("Passwords do not match!");
        }

        setLoading(true);
        try {
            const payload = {
                full_name: formData.full_name,
                email: formData.email,
                password: formData.password,
                role: formData.role
            };

            await API.post('accounts/register/', payload);
            toast.success('Registration successful! Please log in.');
            navigate('/login');
        } catch (error) {
            if (error.response?.data?.email) {
                toast.error("User with this email already exists.");
            } else {
                toast.error(error.response?.data?.error || 'Registration failed. Please check your details.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light py-5">
            <div className="card shadow-lg p-5 rounded-4" style={{ width: '450px', backgroundColor: '#fff' }}>
                <h3 className="text-center mb-4 fw-bold text-primary">Create Account</h3>
                <h6 className="text-center mb-4 text-muted">Join the Company Task System</h6>
                <form onSubmit={handleRegister}>
                    <div className="mb-3">
                        <label className="form-label fw-medium">Full Name</label>
                        <input 
                            type="text" 
                            name="full_name"
                            className="form-control p-2" 
                            placeholder="Enter full name"
                            value={formData.full_name}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-medium">Email address</label>
                        <input 
                            type="email" 
                            name="email"
                            className="form-control p-2" 
                            placeholder="Enter email"
                            value={formData.email}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-medium">Role</label>
                        <select 
                            name="role" 
                            className="form-select p-2" 
                            value={formData.role}
                            onChange={handleChange}
                            required
                        >
                            <option value="EMPLOYEE">Employee</option>
                            <option value="MANAGER">Team Manager</option>
                        </select>
                        <small className="text-muted">Boss accounts cannot be registered publicly.</small>
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-medium">Password</label>
                        <input 
                            type="password" 
                            name="password"
                            className="form-control p-2" 
                            placeholder="Create password (min. 6 chars)"
                            value={formData.password}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="mb-4">
                        <label className="form-label fw-medium">Confirm Password</label>
                        <input 
                            type="password" 
                            name="confirmPassword"
                            className="form-control p-2" 
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2 fw-bold" disabled={loading}>
                        {loading ? 'Registering...' : 'Sign Up'}
                    </button>
                    <div className="text-center mt-4">
                        <span className="text-muted">Already have an account? </span>
                        <Link to="/login" className="text-decoration-none fw-bold">Login here</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
