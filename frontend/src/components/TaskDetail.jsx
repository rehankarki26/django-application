import React, { useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const TaskDetail = ({ taskId, onClose, onUpdate }) => {
    const { user } = useContext(AuthContext);
    const [task, setTask] = useState(null);
    const [updates, setUpdates] = useState([]);
    const [newUpdate, setNewUpdate] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (taskId) {
            fetchTaskDetails();
            fetchTaskUpdates();
        }
    }, [taskId]);

    const fetchTaskDetails = async () => {
        try {
            const res = await API.get(`tasks/${taskId}/`);
            setTask(res.data);
        } catch (error) {
            toast.error("Failed to load task details");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchTaskUpdates = async () => {
        try {
            const res = await API.get(`tasks/${taskId}/`);
            if (res.data.updates) {
                setUpdates(res.data.updates);
            }
        } catch (error) {
            console.error("Failed to load updates:", error);
        }
    };

    const handleAddUpdate = async (e) => {
        e.preventDefault();
        if (!newUpdate.trim()) {
            toast.error("Please enter an update");
            return;
        }

        try {
            await API.post('tasks/updates/', {
                task: taskId,
                progress_note: newUpdate,
                updated_by: user.id
            });
            toast.success("Update added successfully!");
            setNewUpdate('');
            fetchTaskUpdates();
            onUpdate?.();
        } catch (error) {
            toast.error("Failed to add update");
            console.error(error);
        }
    };

    if (loading) return <div className="text-center p-5"><span className="spinner-border"></span></div>;
    if (!task) return null;

    return (
        <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{task.title}</h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        {/* Task Details */}
                        <div className="mb-4">
                            <h6 className="text-muted">Task Details</h6>
                            <div className="row mb-3">
                                <div className="col-md-6">
                                    <p><strong>Priority:</strong> <span className={`badge bg-${task.priority === 'High' ? 'danger' : task.priority === 'Medium' ? 'warning' : 'info'}`}>{task.priority}</span></p>
                                </div>
                                <div className="col-md-6">
                                    <p><strong>Status:</strong> <span className={`badge bg-${task.status === 'Completed' ? 'success' : task.status === 'In Progress' ? 'warning' : 'secondary'}`}>{task.status}</span></p>
                                </div>
                            </div>
                            <div className="mb-3">
                                <p><strong>Description:</strong></p>
                                <p className="text-muted">{task.description}</p>
                            </div>
                            <div className="row">
                                <div className="col-md-6">
                                    <p><strong>Assigned To:</strong> {task.assigned_to_name || 'N/A'}</p>
                                </div>
                                <div className="col-md-6">
                                    <p><strong>Deadline:</strong> {new Date(task.deadline).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>

                        <hr />

                        {/* Task Updates */}
                        <div className="mb-4">
                            <h6 className="text-muted mb-3">Progress Updates</h6>
                            
                            {/* Add Update Form - Only for BOSS and MANAGER */}
                            {(user.role === 'BOSS' || user.role === 'MANAGER') && (
                                <form onSubmit={handleAddUpdate} className="mb-3">
                                    <div className="input-group">
                                        <textarea
                                            className="form-control"
                                            placeholder="Add a progress update..."
                                            value={newUpdate}
                                            onChange={(e) => setNewUpdate(e.target.value)}
                                            rows="2"
                                        ></textarea>
                                        <button className="btn btn-primary" type="submit">Add Update</button>
                                    </div>
                                </form>
                            )}

                            {/* Updates List */}
                            <div className="updates-container" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                {updates && updates.length > 0 ? (
                                    updates.map(update => (
                                        <div key={update.id} className="card mb-2 bg-light">
                                            <div className="card-body p-3">
                                                <div className="d-flex justify-content-between">
                                                    <small className="text-muted fw-bold">{update.updated_by_name || 'Unknown User'}</small>
                                                    <small className="text-muted">{new Date(update.updated_at).toLocaleString()}</small>
                                                </div>
                                                <p className="mb-0 mt-2">{update.progress_note}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted text-center py-3">No updates yet</p>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskDetail;
