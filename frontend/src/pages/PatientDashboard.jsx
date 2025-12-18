import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Calendar, FileText, Activity, User, LogOut, Save, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PatientDashboard = () => {
    const navigate = useNavigate();
    const [tests, setTests] = useState([]);
    const [myAppointments, setMyAppointments] = useState([]);
    const [profile, setProfile] = useState({
        name: '',
        address: '',
        phone: ''
    });
    const [isEditingProfile, setIsEditingProfile] = useState(false);

    const getAuthHeader = () => {
        const token = localStorage.getItem('token');
        return { headers: { Authorization: `Bearer ${token}` } };
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 1. Fetch Catalog (Public)
                const catalogRes = await axios.get('/api/catalog');
                setTests(catalogRes.data);

                // 2. Fetch Profile
                const userStr = localStorage.getItem('user');
                if (userStr) {
                    const user = JSON.parse(userStr);
                    try {
                        const profileRes = await axios.get(`/api/patients/me/${user.id}`, getAuthHeader());
                        setProfile(profileRes.data);
                    } catch (e) {
                        // Profile might not exist yet, pre-fill from auth user
                        setProfile(prev => ({ ...prev, name: `${user.firstName} ${user.lastName}`, userId: user.id }));
                    }
                }
            } catch (err) {
                console.error("Failed to fetch data", err);
            }
        };
        fetchData();
    }, []);

    const handleUpdateProfile = async () => {
        try {
            const userStr = localStorage.getItem('user');
            const user = JSON.parse(userStr);
            const payload = { ...profile, userId: user.id };
            await axios.post('/api/patients', payload, getAuthHeader());
            alert('Profile Updated!');
            setIsEditingProfile(false);
        } catch (err) {
            alert('Update failed: ' + err.message);
        }
    };

    const handleBook = async (testCode) => {
        try {
            const userStr = localStorage.getItem('user');
            const user = userStr ? JSON.parse(userStr) : {}; // Should have userId
            // Fallback if no user object (e.g. regular login didn't return id)
            // Ideally backend returns ID. If not, we might fail or need to fetch profile.

            await axios.post('/api/appointments', {
                patientId: user.id || 'demo-patient-id',
                testCode: testCode,
                datetime: new Date().toISOString()
            }, getAuthHeader());

            alert('Appointment Booked Successfully!');
        } catch (err) {
            alert('Booking failed: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/auth');
    };

    return (
        <div className="dashboard-grid">
            <div className="flex flex-col gap-6">
                <div className="glass-panel">
                    <h2 className="flex items-center gap-2 mb-6">
                        <Activity color="var(--color-secondary)" />
                        Test Catalog
                    </h2>
                    <div className="grid gap-4">
                        {tests.length === 0 && <p>Loading or No Tests Available...</p>}
                        {tests.map(test => (
                            <div key={test.code} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(255,255,255,0.03)',
                                borderRadius: 'var(--radius-sm)'
                            }}>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{test.name}</h3>
                                    <p style={{ margin: 0, fontSize: '0.9rem' }}>{test.specimenType} • {test.tat}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>${test.price}</span>
                                    <button className="btn btn-primary" onClick={() => handleBook(test.code)}>Book Now</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-6">
                <div className="card">
                    <div className="flex justify-between items-start">
                        <h3 className="flex items-center gap-2 mb-4">
                            <User color="var(--color-accent)" /> My Profile
                        </h3>
                        <div className="flex gap-2">
                            <button onClick={handleLogout} className="btn btn-ghost" style={{ padding: '0.2rem 0.5rem' }} title="Logout"><LogOut size={16} /></button>
                            <button onClick={() => setIsEditingProfile(!isEditingProfile)} className="btn btn-ghost" style={{ padding: '0.2rem 0.5rem' }} title="Edit"><Settings size={16} /></button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                        <div>
                            <label className="text-muted text-sm">Full Name</label>
                            <input
                                className="input-field"
                                value={profile.name || ''}
                                disabled={!isEditingProfile}
                                onChange={e => setProfile({ ...profile, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-muted text-sm">Phone</label>
                            <input
                                className="input-field"
                                value={profile.phone || ''}
                                disabled={!isEditingProfile}
                                placeholder="+1 234 567 890"
                                onChange={e => setProfile({ ...profile, phone: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-muted text-sm">Address</label>
                            <textarea
                                className="input-field"
                                value={profile.address || ''}
                                disabled={!isEditingProfile}
                                rows={2}
                                placeholder="123 Health St"
                                onChange={e => setProfile({ ...profile, address: e.target.value })}
                            />
                        </div>
                        {isEditingProfile && (
                            <button className="btn btn-primary w-full" onClick={handleUpdateProfile}>
                                <Save size={16} className="mr-2" /> Save Changes
                            </button>
                        )}
                    </div>
                </div>

                <div className="card">
                    <h3 className="flex items-center gap-2 mb-4">
                        <FileText color="var(--color-primary)" /> Reports
                    </h3>
                    <p className="text-sm text-center text-muted">No reports available yet.</p>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
