import React, { useState } from "react";

const PasswordStrength = () => {
    const [password, setPassword] = useState("");
    const [strength, setStrength] = useState("");

    const evaluateStrength = (password) => {
        if (!password) return "";
        if (password.length < 6) return "Weak";
        if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) return "Strong";
        return "moderate";
    };
    const handleChange = (event) => {
        const newPassword = event.target.value;
        setPassword(newPassword);
        setStrength(evaluateStrength(newPassword));
    }
    return (
        <div className="container">
            <center>
                <h1>Password Strength Checker</h1>
                <input
                    type="password" placweholder="Enter your password"
                    value={password}
                    onChange={handleChange}
                />
                <p>Password Strength: {strength}</p>
            </center>
        </div>

    );
};

export default PasswordStrength;
