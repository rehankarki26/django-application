import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { toast } from 'react-toastify';

const ManagerDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            const response = await API.get('tasks/dashboard-stats/');
            setStats(response.data);
        } catch {
            toast.error("Failed to load dashboard statistics");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    if (loading) return <div>Loading Dashboard...</div>;

    return (
        <div>
            <h2 className="mb-4">Manager Dashboard</h2>
            <div className="row g-4">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0 bg-primary text-white p-4">
                        <h5>Total Team Tasks</h5>
                        <h2>{stats?.total_team_tasks || 0}</h2>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="card shadow-sm border-0 bg-success text-white p-4">
                        <h5>Completed Team Tasks</h5>
                        <h2>{stats?.completed_team_tasks || 0}</h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;
