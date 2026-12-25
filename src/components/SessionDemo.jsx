import React, { useState, useEffect } from 'react';

const SessionDemo = () => {
    const [name, setName] = useState("");
    const [savedNameDisplay, setSavedNameDisplay] = useState("");

    // Load data from session storage when page loads
    useEffect(() => {
        const savedName = sessionStorage.getItem("student");
        if (savedName) {
            setName(savedName);
            setSavedNameDisplay(savedName);
        }
    }, []);

    // Save student name
    const saveName = () => {
        const trimmed = name.trim();
        if (!trimmed) {
            return alert("Enter valid student name");
        }

        sessionStorage.setItem("student", trimmed);
        setSavedNameDisplay(trimmed);
        alert("Saved in Session Storage");
    };

    // Clear student name
    const clearName = () => {
        sessionStorage.removeItem("student");
        setName("");
        setSavedNameDisplay("");
        alert("Session Storage data removed");
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-md-6">
                    <h2>Session Storage Demo</h2>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Student Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <button
                        type="button"
                        onClick={saveName}
                        className="btn btn-success m-2"
                    >
                        Save
                    </button>

                    <button
                        type="button"
                        onClick={clearName}
                        className="btn btn-danger m-2"
                    >
                        Clear
                    </button>

                    <hr />

                    <h5>Student Name : {savedNameDisplay}</h5>
                    <p className="mb-1 text-muted">Note : Refresh Page - Data Stays</p>
                    <p className="mb-0 text-muted">Close Tab - data deleted</p>
                </div>
            </div>
        </div>
    );
};

export default SessionDemo;