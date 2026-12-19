import React, { useState } from "react";
import "./Register.css";
import user_icon from "../assets/person.png";
import email_icon from "../assets/email.png";
import password_icon from "../assets/password.png";
import close_icon from "../assets/close.png";

const Register = () => {
    // State variables for form inputs
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    // UI state
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Redirect to home
    const goHome = () => {
        window.location.href = window.location.origin;
    };

    // Handle form submission
    const register = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const register_url = window.location.origin + "/djangoapp/register";

        try {
            // Send POST request to register endpoint
            const res = await fetch(register_url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userName,
                    password,
                    firstName,
                    lastName,
                    email,
                }),
            });

            const json = await res.json();

            if (json.status) {
                // Save username in session and go to home
                sessionStorage.setItem("username", json.userName);
                goHome();
            } else if (json.error === "Already Registered") {
                setError("That username is already taken. Try a different one.");
            } else {
                setError("We couldn't create your account. Please try again.");
            }
        } catch (err) {
            setError("Can't reach the server. Check your connection and try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register_page">
            <div className="register_card">
                <button
                    type="button"
                    className="register_close"
                    onClick={goHome}
                    aria-label="Close and go to home"
                >
                    <img src={close_icon} alt="" />
                </button>

                <header className="register_header">
                    <h1>Create your account</h1>
                    <p>Sign up to browse dealerships and leave reviews.</p>
                </header>

                <form onSubmit={register} className="register_form">
                    <div className="field">
                        <label htmlFor="username">Username</label>
                        <div className="field_control">
                            <img src={user_icon} className="field_icon" alt="" />
                            <input
                                id="username"
                                type="text"
                                name="username"
                                placeholder="johndoe"
                                autoComplete="username"
                                required
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="field_row">
                        <div className="field">
                            <label htmlFor="first_name">First name</label>
                            <div className="field_control">
                                <img src={user_icon} className="field_icon" alt="" />
                                <input
                                    id="first_name"
                                    type="text"
                                    name="first_name"
                                    placeholder="John"
                                    autoComplete="given-name"
                                    required
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="field">
                            <label htmlFor="last_name">Last name</label>
                            <div className="field_control">
                                <img src={user_icon} className="field_icon" alt="" />
                                <input
                                    id="last_name"
                                    type="text"
                                    name="last_name"
                                    placeholder="Doe"
                                    autoComplete="family-name"
                                    required
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="field">
                        <label htmlFor="email">Email</label>
                        <div className="field_control">
                            <img src={email_icon} className="field_icon" alt="" />
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <div className="field_control">
                            <img src={password_icon} className="field_icon" alt="" />
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="psw"
                                placeholder="Create a password"
                                autoComplete="new-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className="toggle_password"
                                onClick={() => setShowPassword((s) => !s)}
                                aria-pressed={showPassword}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="form_error" role="alert">
                            {error}
                        </div>
                    )}

                    <button type="submit" className="submit" disabled={loading}>
                        {loading ? "Creating account..." : "Create account"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;