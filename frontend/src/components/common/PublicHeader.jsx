import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./PublicHeader.css";

// LOGO IMPORT
import logo from "../../assets/images/krishimitra-logo.png";

const PublicHeader = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleFeaturesClick = (e) => {
        e.preventDefault();

        if (location.pathname !== "/") {
            navigate("/", { state: { scrollTo: "#features" } });
        } else {
            const featuresSection = document.querySelector("#features");

            if (featuresSection) {
                featuresSection.scrollIntoView({
                    behavior: "smooth",
                });
            }
        }
    };

    const handleScrollClick = (e, sectionId, path = "/") => {
        e.preventDefault();

        if (location.pathname !== path) {
            navigate(path, {
                state: { scrollTo: sectionId },
            });
        } else {
            const element = document.querySelector(sectionId);

            if (element) {
                element.scrollIntoView({
                    behavior: "smooth",
                });
            }
        }
    };

    return (
        <header className="public-header">

            <div className="public-header-container">

                {/* ================= LOGO ================= */}

                <Link to="/" className="public-logo-section">

                    <img
                        src={logo}
                        alt="Krishi Mitra"
                        className="public-logo"
                    />

                    <div className="public-logo-text">
                        <h2>Krishi Mitra</h2>
                        <p>Smart Farming Platform</p>
                    </div>

                </Link>

                {/* ================= NAVIGATION ================= */}

                <nav className="public-nav-links">

                    <Link
                        to="/"
                        className={
                            location.pathname === "/" ? "active" : ""
                        }
                    >
                        Home
                    </Link>

                    <a
                        href="#features"
                        onClick={handleFeaturesClick}
                    >
                        Features
                    </a>

                    <a
                        href="#how-it-works"
                        onClick={(e) =>
                            handleScrollClick(
                                e,
                                "#how-it-works",
                                "/"
                            )
                        }
                    >
                        How It Works
                    </a>

                    <a
                        href="#testimonials"
                        onClick={(e) =>
                            handleScrollClick(
                                e,
                                "#testimonials",
                                "/"
                            )
                        }
                    >
                        Success Stories
                    </a>

                    <Link
                        to="/about"
                        className={
                            location.pathname === "/about"
                                ? "active"
                                : ""
                        }
                    >
                        About
                    </Link>

                    <Link
                        to="/privacy"
                        className={
                            location.pathname === "/privacy"
                                ? "active"
                                : ""
                        }
                    >
                        Privacy Policy
                    </Link>

                </nav>

                {/* ================= BUTTONS ================= */}

                <div className="public-auth-buttons">

                    <Link to="/login">
                        <button className="public-login-btn">
                            Login
                        </button>
                    </Link>

                    <Link to="/register">
                        <button className="public-register-btn">
                            Register
                        </button>
                    </Link>

                </div>

            </div>

        </header>
    );
};

export default PublicHeader;