import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { toast } from 'react-toastify';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [refreshInterval, setRefreshInterval] = useState(null);

    const fetchNotifications = async () => {
        try {
            const res = await API.get('notifications/');
            setNotifications(res.data);
        } catch (error) { 
            console.error('Notifications error:', error);
            toast.error("Failed to load notifications"); 
        }
    };

    useEffect(() => {
        fetchNotifications();
        
        // Refresh notifications every 5 seconds to catch new task updates
        const interval = setInterval(fetchNotifications, 5000);
        setRefreshInterval(interval);
        
        return () => clearInterval(interval);
    }, []);

    const markAsRead = async (id) => {
        try {
            await API.patch(`notifications/${id}/`, { is_read: true });
            fetchNotifications();
        } catch { toast.error("Failed to update notification"); }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Notifications</h2>
                <button className="btn btn-sm btn-outline-primary" onClick={fetchNotifications}>
                    Refresh
                </button>
            </div>

            <div className="list-group">
                {notifications.length === 0 ? (
                    <p className="text-muted">No notifications.</p>
                ) : (
                    notifications.map(n => (
                        <div key={n.id} className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${!n.is_read ? 'bg-light border-start border-4 border-primary' : ''}`}>
                            <div>
                                <p className="mb-1">{n.message}</p>
                                <small className="text-muted">{new Date(n.created_at).toLocaleString()}</small>
                            </div>
                            {!n.is_read && (
                                <button className="btn btn-sm btn-outline-primary" onClick={() => markAsRead(n.id)}>
                                    Mark Read
                                </button>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Notifications;
