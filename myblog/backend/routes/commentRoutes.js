import express from "express";
import {
  createComment,
  getCommentsByPostId,
} from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").post(protect, createComment);
router.route("/:postId").get(getCommentsByPostId);

export default router;