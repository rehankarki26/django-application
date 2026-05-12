import { useState, useContext } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';

const VerifyOTP = () => {
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const email = location.state?.email;

    if (!email) {
        return <Navigate to="/login" replace />;
    }

    const handleVerify = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await API.post('accounts/verify-otp/', { email, otp });
            toast.success('Login Successful!');
            login(response.data.user, response.data.access, response.data.refresh);
        } catch (error) {
            toast.error(error.response?.data?.error || 'Invalid OTP. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow-lg p-5 rounded-4" style={{ width: '400px', backgroundColor: '#fff' }}>
                <h3 className="text-center mb-4 fw-bold text-primary">Verify OTP</h3>
                <p className="text-center text-muted mb-4">
                    Please enter the 6-digit code sent to<br/><strong>{email}</strong>
                </p>
                <form onSubmit={handleVerify}>
                    <div className="mb-4">
                        <input 
                            type="text" 
                            className="form-control p-2 text-center fs-4 letter-spacing-2" 
                            placeholder="------"
                            maxLength="6"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required 
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2 fw-bold" disabled={loading}>
                        {loading ? 'Verifying...' : 'Verify OTP'}
                    </button>
                    <div className="text-center mt-3">
                        <button type="button" className="btn btn-link text-decoration-none" onClick={() => navigate('/login')}>
                            Back to Login
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default VerifyOTP;
