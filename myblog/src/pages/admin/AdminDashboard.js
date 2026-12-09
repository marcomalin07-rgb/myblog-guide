
import React, { useEffect, useState } from "react";

const API_BASE = "http://localhost:5000/api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const token = sessionStorage.getItem("token");

      try {
        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [usersRes, postsRes, commentsRes] = await Promise.all([
          fetch(`${API_BASE}/users`, { headers }),
          fetch(`${API_BASE}/blog`, { headers }),
          fetch(`${API_BASE}/comments`, { headers }),
        ]);

        if (!usersRes.ok || !postsRes.ok || !commentsRes.ok) {
          throw new Error("Could not load dashboard data.");
        }

        const usersData = await usersRes.json();
        const postsData = await postsRes.json();
        const commentsData = await commentsRes.json();

        setUsers(Array.isArray(usersData) ? usersData : usersData.users || []);
        setPosts(Array.isArray(postsData) ? postsData : postsData.posts || []);
        setComments(
          Array.isArray(commentsData)
            ? commentsData
            : commentsData.comments || []
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="container mt-5">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="container mt-5 alert alert-danger">{error}</div>;
  }

  return (
    <div className="container mt-5">
      <h1>Admin Dashboard</h1>
      <p>Overview of your blog application.</p>

      <div className="row g-3 mt-3">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <h5>Total Users</h5>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <h5>Total Posts</h5>
            <h2>{posts.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <h5>Total Comments</h5>
            <h2>{comments.length}</h2>
          </div>
        </div>
      </div>

      <h3 className="mt-5">Users</h3>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td colSpan="3">No users found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}