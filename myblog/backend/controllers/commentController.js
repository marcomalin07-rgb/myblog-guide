import Comment from "../models/commentModel.js";
import asyncHandler from "express-async-handler";

// POST /api/comments — add a comment
export const createComment = asyncHandler(async (req, res) => {
  const { postId, content } = req.body;

  if (!req.user) {
    res.status(401);
    throw new Error("Unauthorized: User data missing (Protect middleware failed)");
  }

  const userId = req.user._id;
  const authorName = req.user.username || req.user.email;

  if (!postId || !content) {
    res.status(400);
    throw new Error("Post ID and comment content are required.");
  }

  const comment = new Comment({
    post: postId,
    user: userId,
    author: authorName,
    content: content.trim(),
  });

  const createdComment = await comment.save();

  res.status(201).json({
    message: "Comment posted successfully",
    comment: createdComment,
  });
});

// GET /api/comments/:postId — get comments for a post
export const getCommentsByPostId = asyncHandler(async (req, res) => {
  const { postId } = req.params;

  if (!postId) {
    res.status(400);
    throw new Error("Post ID is required to fetch comments.");
  }

  const comments = await Comment.find({ post: postId }).sort({ createdAt: -1 });

  res.json(comments);
});