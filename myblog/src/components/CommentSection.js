
import React, { useState, useEffect, useCallback } from "react";
import "./commentSection.css";

const API_URL = "http://localhost:5000/api/comments";

function formatTimeElapsed(dateString) {
  const now = new Date();
  const past = new Date(dateString);
  const seconds = Math.floor((now - past) / 1000);

  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d`;

  return past.toLocaleDateString();
}

export default function CommentSection({ postId, currentUser }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = useCallback(async () => {
    if (!postId) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/${postId}`);

      if (!response.ok) {
        throw new Error("Failed to load comments.");
      }

      const data = await response.json();
      setComments(Array.isArray(data) ? data : data.comments || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newComment.trim() || !currentUser || submitting) return;

    setSubmitting(true);
    setError("");

    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          postId,
          content: newComment.trim(),
          author: currentUser.username || currentUser.email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to post comment.");
      }

      setNewComment("");
      await fetchComments();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-5">
      <h3 className="mb-4">Comments</h3>

      {currentUser ? (
        <div className="card shadow-sm mb-5">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <textarea
                className="form-control mb-3"
                rows="3"
                placeholder="Join the discussion and leave a comment!"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                disabled={submitting}
                required
              />

              {error && (
                <div className="text-danger mb-2">{error}</div>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? "Posting..." : "Submit Comment"}
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="alert alert-info mb-5">
          Please log in to leave a comment.
        </div>
      )}

      {loading && <p>Loading comments...</p>}

      {!loading && error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {!loading && comments.length === 0 && !error && (
        <p>No comments yet. Be the first!</p>
      )}

      {!loading &&
        comments.map((comment) => (
          <div className="comment-item d-flex mb-4" key={comment._id}>
            <div className="comment-avatar">
              <div className="avatar-circle">
                {(comment.author || "?").charAt(0).toUpperCase()}
              </div>
            </div>

            <div className="comment-body">
              <div className="comment-box">
                <span className="comment-username">
                  {comment.author}
                </span>
                <span className="comment-text">
                  {comment.content}
                </span>
              </div>

              <div className="comment-meta">
                {comment.createdAt && (
                  <span>
                    {formatTimeElapsed(comment.createdAt)}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
    </section>
  );
}