import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { toast } from 'react-toastify';

const BossDashboard = () => {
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
            <h2 className="mb-4">Boss Dashboard</h2>
            <div className="row g-4">
                <div className="col-md-3">
                    <div className="card shadow-sm border-0 bg-primary text-white p-3">
                        <h5>Total Users</h5>
                        <h2>{stats?.total_users || 0}</h2>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card shadow-sm border-0 bg-success text-white p-3">
                        <h5>Total Teams</h5>
                        <h2>{stats?.total_teams || 0}</h2>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card shadow-sm border-0 bg-info text-white p-3">
                        <h5>Total Tasks</h5>
                        <h2>{stats?.total_tasks || 0}</h2>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card shadow-sm border-0 bg-warning text-white p-3">
                        <h5>Completed Tasks</h5>
                        <h2>{stats?.completed_tasks || 0}</h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BossDashboard;
