import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="container">
            <section className="hero">
                <h1 className="gradient-text">Future of Diagnostics</h1>
                <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                    Experience the next generation of Laboratory Management.
                    Seamless, secure, and instantaneous results.
                </p>

                <div className="flex gap-4 justify-center">
                    <Link to="/auth" className="btn btn-primary">Patient Portal</Link>
                    <Link to="/auth" className="btn btn-ghost">Lab Staff Login</Link>
                </div>
            </section>

            <section className="grid grid-3 gap-8" style={{ marginBottom: '4rem' }}>
                <div className="card">
                    <h3 className="gradient-text">Instant Reports</h3>
                    <p>Download your verified test reports as soon as they are ready. No waiting times.</p>
                </div>
                <div className="card">
                    <h3 className="gradient-text">Secure Cloud</h3>
                    <p>Your medical data is encrypted and stored securely using enterprise-grade architecture.</p>
                </div>
                <div className="card">
                    <h3 className="gradient-text">Real-time Tracking</h3>
                    <p>Track your sample from collection to processing to verification instantly.</p>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
