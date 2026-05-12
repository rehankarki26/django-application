import React, { useEffect, useState, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Profile = () => {
    const { user, updateUser } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [fullName, setFullName] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await API.get('accounts/profile/');
            setProfile(res.data);
            setFullName(res.data.full_name);
            setPreviewUrl(res.data.profile_picture || '');
        } catch (error) {
            toast.error('Failed to load profile');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('full_name', fullName);
        if (selectedFile) {
            formData.append('profile_picture', selectedFile);
        }

        try {
            const res = await API.patch('accounts/profile/', formData);
            toast.success('Profile updated successfully');
            setProfile(res.data);
            updateUser(res.data);
            if (res.data.profile_picture) {
                setPreviewUrl(res.data.profile_picture);
            }
        } catch (error) {
            toast.error('Failed to update profile');
            console.error(error);
        }
    };

    if (loading) return <div className="text-center p-5"><span className="spinner-border"></span></div>;
    if (!profile) return null;

    return (
        <div className="card shadow-sm border-0">
            <div className="card-body p-4">
                <h2 className="mb-4">My Profile</h2>
                <div className="row">
                    <div className="col-md-4 text-center mb-4">
                        <div className="mb-3">
                            <img
                                src={previewUrl || 'https://via.placeholder.com/180?text=Avatar'}
                                alt="Profile"
                                className="rounded-circle img-fluid"
                                style={{ width: '180px', height: '180px', objectFit: 'cover' }}
                            />
                        </div>
                        <p className="text-muted">{profile.email}</p>
                        <p><strong>{profile.role}</strong></p>
                    </div>
                    <div className="col-md-8">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Upload Profile Picture</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="form-control"
                                    onChange={handleFileChange}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary">
                                Save Changes
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
