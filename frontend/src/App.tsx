
import { useEffect, useState } from "react";
import { checkBackend } from "./services/api";
import "./App.css";
import CropRecommendation from "./components/CropRecommendation";

function App() {
    const [status, setStatus] = useState("Connecting...");

    useEffect(() => {
        checkBackend()
            .then((data) => {
                setStatus(data.status);
            })
            .catch(() => {
                setStatus("Connection failed");
            });
    }, []);

    return (
        <div className="app-layout">

            {/* Sidebar */}
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">A</div>
                    <div>
                        <h2>AgriSwarm</h2>
                        <span>INTELLIGENCE PLATFORM</span>
                    </div>
                </div>

                <div className="nav-section">
                    <p className="nav-heading">WORKSPACE</p>

                    <a href="#overview" className="nav-link active">
                        <span>◫</span> Overview
                    </a>

                    <a href="#crops" className="nav-link">
                        <span>♧</span> Crop Recommendation
                    </a>

                    <a href="#disease" className="nav-link">
                        <span>⌕</span> Disease Detection
                    </a>

                    <a href="#weather" className="nav-link">
                        <span>☼</span> Weather Intelligence
                    </a>

                    <a href="#analytics" className="nav-link">
                        <span>▥</span> Analytics
                    </a>
                </div>

                <div className="sidebar-bottom">
                    <div className="system-status">
                        <span className="status-dot"></span>
                        <div>
                            <strong>System status</strong>
                            <small>{status}</small>
                        </div>
                    </div>
                    <p className="sidebar-version">AgriSwarm-AI · v1.0.0</p>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">

                {/* Topbar */}
                <header className="topbar">
                    <div>
                        <p className="breadcrumb">WORKSPACE / OVERVIEW</p>
                        <h1>Dashboard</h1>
                    </div>

                    <div className="topbar-right">
                        <span className="environment-tag">DEVELOPMENT</span>
                        <div className="profile-avatar">AS</div>
                    </div>
                </header>

                {/* Dashboard */}
                <section className="dashboard-content" id="overview">

                    <div className="welcome-section">
                        <div>
                            <p className="eyebrow">AGRICULTURE, POWERED BY INTELLIGENCE</p>
                            <h2>Good day. Welcome to AgriSwarm.</h2>
                            <p className="welcome-description">
                                Your central workspace for smarter, data-driven
                                agricultural decisions.
                            </p>
                        </div>
                        <div className="welcome-decoration">🌱</div>
                    </div>

                    <div className="section-heading">
                        <div>
                            <h2>Platform Overview</h2>
                            <p>Your agricultural intelligence modules at a glance.</p>
                        </div>
                        <span className="demo-tag">DEMO INTERFACE</span>
                    </div>

                    {/* Feature Cards */}
                    <div className="feature-grid">

                        <article className="feature-card" id="crops">
                            <div className="card-top">
                                <div className="feature-icon crop-icon">♧</div>
                                <span className="module-label">MODULE 01</span>
                            </div>
                            <h3>Crop Recommendation</h3>
                            <p>
                                Discover suitable crops using soil properties
                                and environmental conditions.
                            </p>
                            <div className="card-footer">
                                <span>Machine Learning</span>
                                <span className="arrow">↗</span>
                            </div>
                        </article>

                        <article className="feature-card" id="disease">
                            <div className="card-top">
                                <div className="feature-icon disease-icon">⌕</div>
                                <span className="module-label">MODULE 02</span>
                            </div>
                            <h3>Plant Disease Detection</h3>
                            <p>
                                Analyse plant leaf images to identify potential
                                diseases using computer vision.
                            </p>
                            <div className="card-footer">
                                <span>Computer Vision</span>
                                <span className="arrow">↗</span>
                            </div>
                        </article>

                        <article className="feature-card" id="weather">
                            <div className="card-top">
                                <div className="feature-icon weather-icon">☼</div>
                                <span className="module-label">MODULE 03</span>
                            </div>
                            <h3>Weather Intelligence</h3>
                            <p>
                                Access weather insights to support
                                informed agricultural planning.
                            </p>
                            <div className="card-footer">
                                <span>Weather Data</span>
                                <span className="arrow">↗</span>
                            </div>
                        </article>

                        <article className="feature-card" id="analytics">
                            <div className="card-top">
                                <div className="feature-icon analytics-icon">▥</div>
                                <span className="module-label">MODULE 04</span>
                            </div>
                            <h3>Agricultural Analytics</h3>
                            <p>
                                Bring agricultural information together
                                for clearer insights and decisions.
                            </p>
                            <div className="card-footer">
                                <span>Data Analytics</span>
                                <span className="arrow">↗</span>
                            </div>
                        </article>

                    </div>
                    <CropRecommendation />
                    <section className="bottom-panel">
                        <div>
                            <p className="eyebrow">PROJECT DEVELOPMENT</p>
                            <h2>Building smarter agriculture, one module at a time.</h2>
                            <p>
                                The platform foundation is ready. Machine learning
                                models and live agricultural data will be integrated
                                as development progresses.
                            </p>
                        </div>

                        <div className="development-status">
                            <span className="status-dot"></span>
                            <span>Foundation setup complete</span>
                        </div>
                    </section>

                    <footer className="dashboard-footer">
                        <span>© 2026 AgriSwarm-AI</span>
                        <span>Built for smarter agriculture.</span>
                    </footer>

                </section>
            </main>
        </div>
    );
}

export default App;
