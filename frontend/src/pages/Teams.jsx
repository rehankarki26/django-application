import React, { useEffect, useState, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Teams = () => {
    const { user } = useContext(AuthContext);
    const [teams, setTeams] = useState([]);
    const [users, setUsers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ team_name: '', manager: '' });

    const fetchTeams = async () => {
        try {
            const res = await API.get('teams/');
            setTeams(res.data);
        } catch { toast.error("Failed to load teams"); }
    };

    const fetchUsers = async () => {
        try {
            const res = await API.get('accounts/users/');
            // Only Boss can create teams and assign managers
            setUsers(res.data.filter(u => u.role === 'MANAGER'));
        } catch (e) { console.error(e); }
    };

    useEffect(() => {
        fetchTeams();
        if (user.role === 'BOSS') fetchUsers();
    }, [user.role]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('teams/', formData);
            toast.success("Team created successfully!");
            setShowModal(false);
            fetchTeams();
            setFormData({ team_name: '', manager: '' });
        } catch { toast.error("Error creating team"); }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Team Management</h2>
                {user.role === 'BOSS' && (
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Create Team</button>
                )}
            </div>

            <div className="row g-4">
                {teams.map(team => (
                    <div className="col-md-4" key={team.id}>
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-body">
                                <h5 className="card-title text-primary fw-bold">{team.team_name}</h5>
                                <p className="card-text text-muted mb-0">Manager ID: {team.manager}</p>
                                <p className="text-muted"><small>Created: {new Date(team.created_at).toLocaleDateString()}</small></p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Create New Team</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Team Name</label>
                                        <input type="text" name="team_name" className="form-control" onChange={handleChange} required />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Assign Manager</label>
                                        <select name="manager" className="form-select" onChange={handleChange} required>
                                            <option value="">Select Manager</option>
                                            {users.map(u => (
                                                <option key={u.id} value={u.id}>{u.full_name}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                                    <button type="submit" className="btn btn-primary">Save Team</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Teams;
