import React, { useEffect, useState, useCallback } from 'react';

const SessionLoginLogout = () => {
    const [inputName, setInputName] = useState("");
    const [user, setUser] = useState("");
    const [timeLeft, setTimeLeft] = useState(120); // 2 minutes = 120 seconds

    const logout = useCallback((showAlert = true) => {
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("time");
        setUser("");
        setInputName("");
        setTimeLeft(120);
        if (showAlert) {
            alert("Session expired! Logout");
        }
    }, []);

    // Load saved session on mount
    useEffect(() => {
        const savedUser = sessionStorage.getItem("user");
        const savedTime = sessionStorage.getItem("time");

        if (savedUser && savedTime) {
            const parsedTime = Number(savedTime);
            if (!Number.isNaN(parsedTime) && parsedTime > 0) {
                setUser(savedUser);
                setTimeLeft(parsedTime);
            } else {
                logout(false);
            }
        }
    }, [logout]);

    // Countdown timer & persist remaining time
    useEffect(() => {
        if (!user) return;

        sessionStorage.setItem("time", String(timeLeft));

        if (timeLeft <= 0) {
            logout(true);
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [user, timeLeft, logout]);

    const login = () => {
        const trimmed = inputName.trim();
        if (!trimmed) return alert("Enter Name");

        sessionStorage.setItem("user", trimmed);
        sessionStorage.setItem("time", "120");
        setUser(trimmed);
        setTimeLeft(120);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-md-6">
                    <h4>AUTO LOGOUT USING SESSIONSTORAGE</h4>
                    <div className="card p-3">
                        {!user ? (
                            <>
                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    placeholder="Enter Username"
                                    value={inputName}
                                    onChange={(e) => setInputName(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") login();
                                    }}
                                />
                                <button
                                    type="button"
                                    className="btn btn-warning"
                                    onClick={login}
                                >
                                    Login
                                </button>
                            </>
                        ) : (
                            <>
                                <h1>Welcome {user}</h1>
                                <h3 className="text-danger">
                                    Auto Logout : {formatTime(timeLeft)} ({timeLeft}s)
                                </h3>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={() => logout(false)}
                                >
                                    Logout Now
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SessionLoginLogout;