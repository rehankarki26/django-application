import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
    const { user } = useContext(AuthContext);

    const navLinkClass = ({ isActive }) => 
        `nav-link p-3 rounded mb-2 text-white ${isActive ? 'bg-primary' : ''}`;

    return (
        <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark" style={{ width: '250px', minHeight: '100vh' }}>
            <h5 className="text-center mt-3 mb-4 fw-bold">TaskFlow</h5>
            <hr />
            <ul className="nav nav-pills flex-column mb-auto">
                {user?.role === 'BOSS' && (
                    <li className="nav-item">
                        <NavLink to="/boss-dashboard" className={navLinkClass}>Dashboard</NavLink>
                    </li>
                )}
                {user?.role === 'MANAGER' && (
                    <li className="nav-item">
                        <NavLink to="/manager-dashboard" className={navLinkClass}>Dashboard</NavLink>
                    </li>
                )}
                {user?.role === 'EMPLOYEE' && (
                    <li className="nav-item">
                        <NavLink to="/employee-dashboard" className={navLinkClass}>Dashboard</NavLink>
                    </li>
                )}
                
                <li className="nav-item">
                    <NavLink to="/tasks" className={navLinkClass}>Tasks</NavLink>
                </li>

                {(user?.role === 'BOSS' || user?.role === 'MANAGER') && (
                    <li className="nav-item">
                        <NavLink to="/teams" className={navLinkClass}>Teams</NavLink>
                    </li>
                )}
                
                {user?.role === 'BOSS' && (
                    <li className="nav-item">
                        <NavLink to="/users" className={navLinkClass}>Users</NavLink>
                    </li>
                )}

                <li className="nav-item">
                    <NavLink to="/notifications" className={navLinkClass}>Notifications</NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/profile" className={navLinkClass}>Profile</NavLink>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;
