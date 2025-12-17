import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, CreditCard, PieChart, ArrowRight, User, Menu, X, Trash,
    CheckCircle, Activity, Globe, Lock, ChevronRight, BarChart3, Fingerprint
} from 'lucide-react';

// --- Variants for Animations ---
const fadeInUp = {
    initial: { y: 40, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    exit: { y: -20, opacity: 0, transition: { duration: 0.4 } }
};

const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
};

const pageTransition = {
    initial: { opacity: 0, filter: 'blur(10px)' },
    animate: { opacity: 1, filter: 'blur(0px)', transition: { duration: 1, ease: 'circOut' } },
    exit: { opacity: 0, filter: 'blur(10px)', transition: { duration: 0.5 } }
};

// --- Components ---

const Navbar = ({ onNavigate, currentPage }) => (
    <nav style={{
        padding: '1.5rem 0',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(255,255,255,0.9)',
        backdropFilter: 'saturate(180%) blur(20px)',
        zIndex: 100
    }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <motion.div
                whileHover={{ scale: 1.05 }}
                style={{ fontWeight: 900, letterSpacing: '0.2em', cursor: 'pointer', fontSize: '1.2rem' }}
                onClick={() => onNavigate('landing')}
            >
                AlT BANK
            </motion.div>
            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                {['Wealth', 'Private'].map((item) => (
                    <motion.a
                        key={item}
                        href="#"
                        whileHover={{ scale: 1.1, color: '#000' }}
                        onClick={(e) => { e.preventDefault(); onNavigate(item.toLowerCase()); }}
                        style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: currentPage === item.toLowerCase() ? '#000' : '#888', letterSpacing: '0.1em' }}
                    >
                        {item}
                    </motion.a>
                ))}
                <button onClick={() => onNavigate('admin')} style={{ fontSize: '0.7rem', color: '#888', border: 'none', background: 'none' }}>STAFF_CMD</button>
                <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: '#333' }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary"
                    onClick={() => onNavigate('register')}
                >
                    Access Portal
                </motion.button>
            </div>
        </div>
    </nav>
);

const LandingPage = ({ onJoin }) => (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
        <header className="section" style={{ textAlign: 'center', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <div className="container">
                <motion.div variants={staggerContainer} initial="initial" animate="animate">
                    <motion.div
                        variants={fadeInUp}
                        style={{ display: 'inline-block', padding: '0.5rem 1rem', border: '1px solid #eee', fontSize: '0.6rem', fontWeight: 900, letterSpacing: '0.3em', marginBottom: '2rem', textTransform: 'uppercase' }}
                    >
                        Established 2025 • Sovereign Cloud
                    </motion.div>
                    <motion.h1
                        variants={fadeInUp}
                        style={{ fontSize: 'clamp(3.5rem, 12vw, 10rem)', marginBottom: '1.5rem', lineHeight: 0.9 }}
                    >
                        Wealth <br /> Redefined.
                    </motion.h1>
                    <motion.p
                        variants={fadeInUp}
                        style={{ maxWidth: '700px', margin: '0 auto 4rem', fontSize: '1.4rem', color: '#444' }}
                    >
                        A high-frequency banking infrastructure engineered for those who demand absolute financial sovereignty and digital stealth.
                    </motion.p>
                    <motion.div variants={fadeInUp}>
                        <motion.button
                            whileHover={{ scale: 1.05, letterSpacing: '0.2em' }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-primary"
                            onClick={onJoin}
                            style={{ padding: '2rem 5rem', fontSize: '1.2rem', transition: 'letter-spacing 0.3s' }}
                        >
                            Initialize Account
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </header>

        <motion.section
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid"
        >
            {[
                { icon: Shield, title: "Zero Knowledge", desc: "Your data is encrypted using military-grade sovereign protocols. We know nothing, you own everything." },
                { icon: Terminal, title: "Direct API", desc: "Execute high-volume transactions via our direct node access. No intermediaries, no delays." },
                { icon: Fingerprint, title: "Biometric Vaults", desc: "Physical asset protection backed by decentralized authentication layers." }
            ].map((feat, i) => (
                <motion.div variants={fadeInUp} key={i} className="grid-item" style={{ borderRight: i < 2 ? '1px solid #eee' : 'none' }}>
                    <feat.icon size={40} strokeWidth={1.5} style={{ marginBottom: '2rem' }} />
                    <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{feat.title}</h3>
                    <p style={{ fontSize: '1rem', color: '#666' }}>{feat.desc}</p>
                </motion.div>
            ))}
        </motion.section>

        <footer className="section" style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)', paddingTop: '10rem' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '4rem' }}>
                <div>
                    <h2 style={{ fontSize: '4rem', marginBottom: '2rem' }}>AlT BANK</h2>
                    <p style={{ color: '#555', maxWidth: '400px' }}>The official financial institution of the AlT Integrated Universe. Built for the citizens of tomorrow.</p>
                </div>
                <div>
                    <h4 className="label" style={{ color: '#555', marginBottom: '2rem' }}>Network</h4>
                    <ul style={{ listStyle: 'none', padding: 0, lineHeight: 2, fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700 }}>
                        <li>Status: Online</li>
                        <li>Nodes: 142</li>
                        <li>Encryption: AES-256</li>
                    </ul>
                </div>
                <div>
                    <h4 className="label" style={{ color: '#555', marginBottom: '2rem' }}>Legal</h4>
                    <ul style={{ listStyle: 'none', padding: 0, lineHeight: 2, fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700 }}>
                        <li>RP Compliance</li>
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                    </ul>
                </div>
            </div>
            <div className="container" style={{ marginTop: '8rem', borderTop: '1px solid #222', paddingTop: '2rem', fontSize: '0.6rem', color: '#333', textAlign: 'center', letterSpacing: '0.5em' }}>
                NON-REAL ENTITY • FICTIONAL PURPOSES ONLY
            </div>
        </footer>
    </motion.div>
);

const WealthPage = () => (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit" className="container" style={{ padding: '8rem 0' }}>
        <motion.h1 style={{ fontSize: '6rem', marginBottom: '2rem' }}>Wealth.</motion.h1>
        <div className="grid">
            <div className="grid-item">
                <BarChart3 size={40} style={{ marginBottom: '1rem' }} />
                <h3>Portfolio Index</h3>
                <p>Real-time tracking of your assets across all sectors of the AlT Universe.</p>
            </div>
            <div className="grid-item">
                <Globe size={40} style={{ marginBottom: '1rem' }} />
                <h3>Offshore Nodes</h3>
                <p>Assets distributed across multiple jurisdictional nodes for maximum safety.</p>
            </div>
        </div>
    </motion.div>
);

const Terminal = ({ size, strokeWidth, style }) => <Activity size={size} strokeWidth={strokeWidth} style={style} />;

const RegisterPage = ({ onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData.entries());
            const apps = JSON.parse(localStorage.getItem('alt_apps') || '[]');
            apps.push({ ...data, id: Date.now(), status: 'pending', timestamp: new Date().toISOString() });
            localStorage.setItem('alt_apps', JSON.stringify(apps));
            setLoading(false);
            onSuccess();
        }, 2000);
    };

    return (
        <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit" className="container" style={{ maxWidth: '600px', padding: '10rem 0' }}>
            <motion.div variants={fadeInUp}>
                <h2 style={{ fontSize: '4rem', marginBottom: '1rem' }}>Portal.</h2>
                <p style={{ marginBottom: '4rem', color: '#888' }}>Enter your credentials to initialize your sovereign identity within the AlT Network.</p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                    <div style={{ position: 'relative' }}>
                        <label className="label">Identity Designation</label>
                        <input name="name" required placeholder="SURNAME, GIVEN NAME" style={{ background: 'transparent', border: 'none', borderBottom: '2px solid #000', padding: '1rem 0', borderRadius: 0 }} />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <label className="label">Citizen ID (CID)</label>
                        <input name="cid" required placeholder="XX-XXXXXXXX" style={{ background: 'transparent', border: 'none', borderBottom: '2px solid #000', padding: '1rem 0', borderRadius: 0 }} />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <label className="label">Sector Occupation</label>
                        <input name="job" required placeholder="CORPORATE / FREELANCE / OTHER" style={{ background: 'transparent', border: 'none', borderBottom: '2px solid #000', padding: '1rem 0', borderRadius: 0 }} />
                    </div>
                    <motion.button
                        disabled={loading}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn-primary"
                        type="submit"
                        style={{ marginTop: '2rem', padding: '2rem' }}
                    >
                        {loading ? 'UPLOADING PACKETS...' : 'INITIALIZE UPLINK'}
                    </motion.button>
                </form>
            </motion.div>
        </motion.div>
    );
};

const AdminDashboard = () => {
    const [apps, setApps] = useState(JSON.parse(localStorage.getItem('alt_apps') || '[]'));
    const [selected, setSelected] = useState(null);

    const deleteApp = (id) => {
        const updated = apps.filter(a => a.id !== id);
        setApps(updated);
        localStorage.setItem('alt_apps', JSON.stringify(updated));
        if (selected?.id === id) setSelected(null);
    };

    const updateStatus = (id, status) => {
        const updated = apps.map(a => a.id === id ? { ...a, status } : a);
        setApps(updated);
        localStorage.setItem('alt_apps', JSON.stringify(updated));
        if (selected?.id === id) setSelected({ ...selected, status });
    };

    return (
        <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit" style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '4rem 0' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6rem', borderBottom: '1px solid #333', paddingBottom: '2rem' }}>
                    <div>
                        <h2 style={{ fontSize: '3rem', letterSpacing: '-0.05em' }}>CORE_TERMINAL</h2>
                        <p style={{ color: '#666', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Security Clearance: LEVEL 4</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '1.5rem', fontWeight: 900 }}>{apps.filter(a => a.status === 'pending').length}</p>
                        <p className="label" style={{ color: '#666' }}>Pending Packets</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
                    {/* List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: '#222', border: '1px solid #222' }}>
                        {apps.length === 0 && <div style={{ padding: '4rem', textAlign: 'center', backgroundColor: '#000' }}>NO DATA PACKETS DETECTED</div>}
                        {apps.map(app => (
                            <motion.div
                                key={app.id}
                                onClick={() => setSelected(app)}
                                whileHover={{ backgroundColor: '#111' }}
                                style={{
                                    padding: '2rem',
                                    backgroundColor: selected?.id === app.id ? '#111' : '#000',
                                    cursor: 'pointer',
                                    borderLeft: selected?.id === app.id ? '4px solid #fff' : '4px solid transparent',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}
                            >
                                <div>
                                    <h4 style={{ margin: 0 }}>{app.name}</h4>
                                    <p style={{ fontSize: '0.6rem', color: '#555', marginTop: '0.5rem' }}>{app.cid} • {new Date(app.id).toLocaleTimeString()}</p>
                                </div>
                                <div style={{
                                    fontSize: '0.6rem',
                                    padding: '0.2rem 0.6rem',
                                    border: '1px solid currentColor',
                                    color: app.status === 'approved' ? '#00ff00' : app.status === 'denied' ? '#ff0000' : '#888'
                                }}>
                                    {app.status.toUpperCase()}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Details */}
                    <div style={{ border: '1px solid #222', padding: '3rem', backgroundColor: '#080808', position: 'sticky', top: '10rem', height: 'fit-content' }}>
                        <AnimatePresence mode="wait">
                            {!selected ? (
                                <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: '#444', textAlign: 'center' }}>
                                    SELECT A PACKET FOR DECRYPTION
                                </motion.div>
                            ) : (
                                <motion.div key={selected.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                                    <h5 className="label" style={{ color: '#444' }}>Subject Identification</h5>
                                    <h3 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>{selected.name}</h3>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '4rem' }}>
                                        <div>
                                            <p className="label" style={{ color: '#444' }}>CID</p>
                                            <p>{selected.cid}</p>
                                        </div>
                                        <div>
                                            <p className="label" style={{ color: '#444' }}>Occupation</p>
                                            <p>{selected.job}</p>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <motion.button
                                            whileHover={{ backgroundColor: '#fff', color: '#000' }}
                                            onClick={() => updateStatus(selected.id, 'approved')}
                                            style={{ flex: 1, background: 'transparent', border: '1px solid #fff', color: '#fff' }}
                                        >
                                            APPROVE
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ backgroundColor: '#ff0000', borderColor: '#ff0000' }}
                                            onClick={() => updateStatus(selected.id, 'denied')}
                                            style={{ flex: 1, background: 'transparent', border: '1px solid #444', color: '#444' }}
                                        >
                                            DENY
                                        </motion.button>
                                        <button
                                            onClick={() => deleteApp(selected.id)}
                                            style={{ background: 'transparent', border: 'none', color: '#444' }}
                                        >
                                            <Trash size={18} />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

// --- Main App ---

export default function App() {
    const [page, setPage] = useState('landing');

    // Scroll to top on page change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [page]);

    return (
        <div>
            <Navbar onNavigate={setPage} currentPage={page} />
            <main>
                <AnimatePresence mode="wait">
                    {page === 'landing' && <LandingPage key="landing" onJoin={() => setPage('register')} />}
                    {page === 'register' && <RegisterPage key="register" onSuccess={() => setPage('landing')} />}
                    {page === 'admin' && <AdminDashboard key="admin" />}
                    {page === 'wealth' && <WealthPage key="wealth" />}
                    {page === 'private' && <div className="container" style={{ padding: '8rem 0' }}><h1>Private Banking.</h1><p>Under maintenance.</p></div>}
                </AnimatePresence>
            </main>
        </div>
    );
}

