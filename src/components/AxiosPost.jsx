import React, { useState } from 'react';
import axios from 'axios';

const AxiosPost = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("");

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5001/users", {
                name,
                email,
            });
            console.log("User Created", res.data);
            setStatus(`Added: ${res.data.name}`);
            setName("");
            setEmail("");
        } catch (err) {
            console.log("Error", err);
            setStatus("Error adding user");
        }
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-md-6">
                    <input
                        type="text"
                        className="form-control mb-2"
                        placeholder="Enter Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <input
                        type="email"
                        className="form-control mb-2"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleSubmit}
                    >
                        Create User
                    </button>
                    {status && <p className="mt-2">{status}</p>}
                </div>
            </div>
        </div>
    );
};

export default AxiosPost;