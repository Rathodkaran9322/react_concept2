import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AxiosCrud = () => {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [editId, setEditId] = useState(null);
    const [originalUser, setOriginalUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const API = "http://localhost:5001/users";

    // READ - Fetch Users (GET)
    const fetchUsers = async () => {
        try {
            const res = await axios.get(API);
            setUsers(res.data || []);
        } catch (err) {
            console.error("Error Fetching Users:", err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // CREATE - Add User (POST)
    const handleAddUser = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post(API, {
                name: name.trim(),
                email: email.trim(),
            });
            alert("User Added Successfully");
            clearForm();
            fetchUsers();
        } catch (err) {
            console.error("Error Adding User:", err);
            alert("Failed to add user.");
        } finally {
            setLoading(false);
        }
    };

    // UPDATE - Full update (PUT)
    const handlePutUpdate = async () => {
        if (editId === null) return;
        setLoading(true);

        try {
            await axios.put(`${API}/${editId}`, {
                name: name.trim(),
                email: email.trim(),
            });
            alert("User Updated Successfully (PUT)");
            clearForm();
            fetchUsers();
        } catch (err) {
            console.error("Error Updating User (PUT):", err);
            alert("Failed to update user.");
        } finally {
            setLoading(false);
        }
    };

    // UPDATE - Partial update (PATCH)
    const handlePatchUpdate = async () => {
        if (editId === null) return;

        const payload = {};
        if (name.trim() !== "" && name.trim() !== (originalUser?.name ?? "")) {
            payload.name = name.trim();
        }
        if (email.trim() !== "" && email.trim() !== (originalUser?.email ?? "")) {
            payload.email = email.trim();
        }

        if (Object.keys(payload).length === 0) {
            alert("No changes to patch.");
            return;
        }

        setLoading(true);
        try {
            await axios.patch(`${API}/${editId}`, payload);
            alert("User Updated Successfully (PATCH)");
            clearForm();
            fetchUsers();
        } catch (err) {
            console.error("Error Updating User (PATCH):", err);
            alert("Failed to patch user.");
        } finally {
            setLoading(false);
        }
    };

    // EDIT User (Load data into form)
    const handleEdit = (user) => {
        setName(user.name ?? "");
        setEmail(user.email ?? "");
        setEditId(user.id);
        setOriginalUser(user);
    };

    // Clear Form / Exit Edit Mode
    const clearForm = () => {
        setName("");
        setEmail("");
        setEditId(null);
        setOriginalUser(null);
    };

    // DELETE User
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}/${id}`);
            alert("User Deleted Successfully");
            if (editId === id) {
                clearForm();
            }
            fetchUsers();
        } catch (err) {
            console.error("Error Deleting User:", err);
            alert("Failed to delete user.");
        }
    };

    return (
        <div className="container mt-4">
            <h1 className="mb-3">Axios CRUD Application</h1>

            <form onSubmit={handleAddUser}>
                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter Name"
                    value={name ?? ""}
                    onChange={(e) => setName(e.target.value)}
                    required={editId === null}
                />

                <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Enter Email"
                    value={email ?? ""}
                    onChange={(e) => setEmail(e.target.value)}
                    required={editId === null}
                />

                {editId === null ? (
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        Add User (POST)
                    </button>
                ) : (
                    <div className="d-flex flex-column gap-2">
                        <button
                            type="button"
                            className="btn btn-info text-white"
                            disabled={loading}
                            onClick={handlePutUpdate}
                        >
                            Update User(PUT)
                        </button>

                        <button
                            type="button"
                            className="btn btn-warning"
                            disabled={loading}
                            onClick={handlePatchUpdate}
                        >
                            Update User(Patch)
                        </button>

                        <button
                            type="button"
                            className="btn btn-danger"
                            disabled={loading}
                            onClick={clearForm}
                        >
                            Clear Form
                        </button>
                    </div>
                )}
            </form>

            <table className="table table-bordered table-striped table-primary mt-4">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user, index) => (
                        <tr key={user.id ?? index}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <button
                                    type="button"
                                    className="btn btn-warning me-2"
                                    onClick={() => handleEdit(user)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={() => handleDelete(user.id)}
                                >
                                    delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AxiosCrud;