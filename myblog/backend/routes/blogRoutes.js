import express from "express";
import {
  getAllPosts,
  getPostById,
  createPost,
} from "../controllers/blogPostController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllPosts);
router.post("/", protect, admin, createPost);
router.get("/:id", getPostById);

export default router;