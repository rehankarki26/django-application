import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom px-4 py-3">
            <div className="container-fluid">
                <span className="navbar-brand mb-0 h1 fw-bold text-primary">Company Task Management System</span>
                <div className="d-flex align-items-center">
                    <div className="d-flex align-items-center me-3">
                    <img
                        src={user?.profile_picture || 'https://via.placeholder.com/40?text=U'}
                        alt="Avatar"
                        className="rounded-circle me-2"
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                    />
                    <span className="fw-medium">
                        {user?.full_name} ({user?.role})
                    </span>
                </div>
                <button className="btn btn-outline-danger btn-sm" onClick={logout}>
                    Logout
                </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
