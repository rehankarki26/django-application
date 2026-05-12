import React, { useEffect, useState, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import TaskDetail from '../components/TaskDetail';

const Tasks = () => {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedTaskId, setSelectedTaskId] = useState(null);
    const [formData, setFormData] = useState({
        title: '', description: '', assigned_to: '', priority: 'Medium', deadline: '', status: 'Pending'
    });

    const fetchTasks = async () => {
        try {
            const res = await API.get('tasks/');
            setTasks(res.data);
        } catch { toast.error("Failed to load tasks"); }
    };

    const fetchUsers = async () => {
        try {
            const res = await API.get('accounts/users/');
            setUsers(res.data);
        } catch (e) { console.error(e); }
    };

    useEffect(() => {
        fetchTasks();
        if (user.role === 'BOSS' || user.role === 'MANAGER') fetchUsers();
    }, [user.role]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('tasks/', { ...formData, assigned_by: user.id });
            toast.success("Task created successfully!");
            setShowModal(false);
            fetchTasks();
            setFormData({ title: '', description: '', assigned_to: '', priority: 'Medium', deadline: '', status: 'Pending' });
        } catch { toast.error("Error creating task"); }
    };

    const updateStatus = async (taskId, newStatus) => {
        try {
            await API.patch(`tasks/${taskId}/`, { status: newStatus });
            toast.success("Status updated!");
            fetchTasks();
        } catch { toast.error("Error updating status"); }
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case 'Completed': return 'bg-success';
            case 'In Progress': return 'bg-warning text-dark';
            default: return 'bg-secondary';
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Task Management</h2>
                {(user.role === 'BOSS' || user.role === 'MANAGER') && (
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Create Task</button>
                )}
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <table className="table table-hover mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>Title</th>
                                <th>Priority</th>
                                <th>Deadline</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.map(task => (
                                <tr key={task.id}>
                                    <td className="fw-medium">{task.title}</td>
                                    <td>{task.priority}</td>
                                    <td>{new Date(task.deadline).toLocaleDateString()}</td>
                                    <td>
                                        <span className={`badge ${getStatusBadge(task.status)}`}>{task.status}</span>
                                    </td>
                                    <td>
                                        <button 
                                            className="btn btn-sm btn-info me-2"
                                            onClick={() => setSelectedTaskId(task.id)}
                                        >
                                            View Details
                                        </button>
                                        <select 
                                            className="form-select form-select-sm" 
                                            style={{ width: 'auto', display: 'inline-block' }}
                                            value={task.status}
                                            onChange={(e) => updateStatus(task.id, e.target.value)}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Completed">Completed</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal for Creating Task */}
            {showModal && (
                <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Create New Task</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Title</label>
                                        <input type="text" name="title" className="form-control" onChange={handleChange} required />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Description</label>
                                        <textarea name="description" className="form-control" onChange={handleChange} required></textarea>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Assign To</label>
                                        <select name="assigned_to" className="form-select" onChange={handleChange} required>
                                            <option value="">Select Employee</option>
                                            {users.map(u => (
                                                <option key={u.id} value={u.id}>{u.full_name} ({u.role})</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Priority</label>
                                        <select name="priority" className="form-select" onChange={handleChange}>
                                            <option value="Low">Low</option>
                                            <option value="Medium">Medium</option>
                                            <option value="High">High</option>
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Deadline</label>
                                        <input type="datetime-local" name="deadline" className="form-control" onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                                    <button type="submit" className="btn btn-primary">Save Task</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Task Detail Modal */}
            {selectedTaskId && (
                <TaskDetail 
                    taskId={selectedTaskId} 
                    onClose={() => setSelectedTaskId(null)}
                    onUpdate={fetchTasks}
                />
            )}
        </div>
    );
};

export default Tasks;
