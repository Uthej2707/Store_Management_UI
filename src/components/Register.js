import React, { useState } from "react";
import { registerUser } from "../services/api";
import { toast } from "react-toastify";

function Register({ onRegisterSuccess, onBackToLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            await registerUser({
                username,
                password,
                role: "USER"
            });

            toast.success("Registration successful. Please login.");

            setUsername("");
            setPassword("");

            onRegisterSuccess();

        } catch (error) {
            console.error("Registration failed", error);
            toast.error("Registration failed");
        }
    };

    return (
        <div className="card">
            <h2>Customer Registration</h2>

            <form onSubmit={handleRegister}>
                <input
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Register</button>
            </form>

            <p>
                Already have an account?{" "}
                <button onClick={onBackToLogin}>Back to Login</button>
            </p>
        </div>
    );
}

export default Register;