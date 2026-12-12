const blogModel = require("../model/blogModel");

// create a new blog post
const createBlog = async (req, res) => {
  try {
    const { title, content, image, author } = req.body;

    //check required fields
    if (!title || !content) {
      return res.status(400).json({
        message: "Please fill all  fields",
      });
    }
    const blog = await blogModel.create({
      title,
      content,
      image,
      author: req.user.id,
    });
    const populatedBlog = await blog.populate("author", "-password");
    res.status(201).json({
      message: "Blog post created successfully",
      blog: populatedBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get all blog posts
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await blogModel.find().populate("author", "-password");
    res.status(200).json({
      blogs,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get blog by id
const getBlogById = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.params.id).populate("author", "-password");
    if (!blog) {
      return res.status(404).json({
        message: "Blog post not found",
      });
    }
    res.status(200).json({
      message: "Blog post retrieved successfully", 
      blog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// update blog by id
const updateBlogById = async (req, res) => {
  try {
    const { title, content, image } = req.body;
    const blog = await blogModel.findByIdAndUpdate(
      req.params.id,
      { title, content, image },
      { new: true }
    ).populate("author", "-password");

    if (!blog) {
      return res.status(404).json({
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      message: "Blog post updated successfully",
      blog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// delete blog
const deleteBlogById = async (req, res) => {
  try {
    const blog = await blogModel.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      message: "Blog post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlogById,
  deleteBlogById
};
