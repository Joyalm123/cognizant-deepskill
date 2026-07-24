import React, { useState, useEffect } from 'react';

function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to fetch user data');
                }
                return res.json();
            })
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="spinner">Loading REST API data...</div>;
    if (error) return <div className="error-msg">Error: {error}</div>;

    return (
        <div className="user-container">
            <h2>User Directory (Fetched from REST API)</h2>
            <div className="grid">
                {users.map(u => (
                    <div key={u.id} className="user-card">
                        <h4>{u.name}</h4>
                        <p><strong>Username:</strong> {u.username}</p>
                        <p><strong>Email:</strong> {u.email}</p>
                        <p><strong>Company:</strong> {u.company.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserList;
