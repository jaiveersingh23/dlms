import React from 'react';
import { Link } from 'react-router-dom';
import { Microscope, LogIn } from 'lucide-react';

const Layout = ({ children }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <nav className="navbar">
                <Link to="/" className="nav-logo">
                    <Microscope size={32} />
                    <span>DLMS</span>
                </Link>
                <div className="flex gap-4 items-center">
                    {/* Simplified Nav */}
                </div>
            </nav>
            <main className="container" style={{ flex: 1 }}>
                {children}
            </main>
            <footer className="text-center" style={{ padding: '2rem', opacity: 0.5, fontSize: '0.9rem' }}>
                &copy; 2025 DLMS Inc. Powered by Microservices.
            </footer>
        </div>
    );
};

export default Layout;
