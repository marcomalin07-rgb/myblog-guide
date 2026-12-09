
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import CommentSection from "./CommentSection.js";

const API_URL = "http://localhost:5000/api/blog";

export default function SinglePostView({ currentUser }) {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setError("");

      try {
        const token = sessionStorage.getItem("token");

        const response = await fetch(`${API_URL}/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch post.");
        }

        setPost(data.post || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
        <p>Loading post...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger container mt-5">
        {error}
      </div>
    );
  }

  if (!post) {
    return (
      <div className="alert alert-warning container mt-5">
        Post not found.
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <article>
        <header className="mb-4">
          <h1 className="fw-bold">{post.title}</h1>
          <div className="text-muted fst-italic">
            Posted on{" "}
            {post.createdAt
              ? new Date(post.createdAt).toLocaleDateString()
              : "Unknown date"}
          </div>
        </header>

        <section className="mb-5">
          <p className="fs-5">{post.content}</p>
        </section>

        <CommentSection
          postId={post._id}
          currentUser={currentUser}
        />
      </article>
    </div>
  );
}