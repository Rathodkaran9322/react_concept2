import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AxiosExample = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get("http://localhost:5001/users")
            .then((response) => {
                setUsers(response.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setError("Failed to load users.");
                setLoading(false);
            });
    }, []);

    if (loading) return <p className="container mt-3">Loading...</p>;
    if (error) return <p className="container mt-3 text-danger">{error}</p>;

    return (
        <div className="container mt-4">
            <h2 className="mb-3">Users List</h2>
            <div className="row">
                {users.map((user) => (
                    <div className="col-md-4 mb-3" key={user.id}>
                        <div className="card border border-primary p-3 h-100">
                            <h5>{user.name}</h5>
                            <p className="mb-0"><strong>Email:</strong> {user.email}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AxiosExample;