const express = require("express");

const router = express.Router();

const { createBlog } = require("../controller/blogController");
const { getAllBlogs } = require("../controller/blogController");
const { getBlogById } = require("../controller/blogController");
const { updateBlogById } = require("../controller/blogController");
const { deleteBlogById } = require("../controller/blogController");
const { protect } = require("../middleware/authmiddleware.js");

// CREATE A NEW BLOG POST
router.post("/create", protect, createBlog);
// GET ALL BLOG POSTS
router.get("/", getAllBlogs);
// GET BLOG BY ID
router.get("/:id", getBlogById);
// UPDATE BLOG BY ID
router.put("/:id", protect, updateBlogById);
// DELETE BLOG BY ID
router.delete("/:id", protect, deleteBlogById);

module.exports = router;
