import { Router } from "express";
import { createBlog, getAllBlogs, getBlogById, updateBlog, deleteBlog, getMyBlogs} from "../controllers/Blog.controllers.js";

import verifyToken from "../middlewares/Auth.middleware.js";
const router=Router();

//Create Blog
router.post("/",verifyToken,createBlog);
router.get("/",getAllBlogs);
router.get("/my-blogs",verifyToken, getMyBlogs);
router.get("/:id",getBlogById);
router.patch("/:id",verifyToken, updateBlog);
router.delete("/:id",verifyToken, deleteBlog);

export default router;