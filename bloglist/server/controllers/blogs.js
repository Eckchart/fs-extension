const blogsRouter = require("express").Router();
const Blog = require("../models/blog");
const Comment = require("../models/comment");

blogsRouter.get("/", async (req, res) => {
  const blogs = await Blog.find({})
    .populate("user", { username: 1, name: 1 })
    .populate("comments", { blog: 0 });
  res.json(blogs);
});

blogsRouter.post("/", async (req, res) => {
  const user = req.user; // the user who added the blog
  const blog = new Blog(req.body);
  blog.user = user._id;
  const savedBlog = await blog.save();

  // Make the created blog have the same "shape" as in the GET
  // endpoint (i.e. populate its `user` path), instead of letting
  // `blog.user` be just an ID (makes sense!).
  await savedBlog.populate("user", { username: 1, name: 1 });

  user.blogs = user.blogs.concat(savedBlog._id);
  await user.save();

  res.status(201).json(savedBlog);
});

blogsRouter.post("/:id/comments", async (req, res) => {
  const blogId = req.params.id;
  const blogOfComment = await Blog.findById(blogId);
  if (!blogOfComment) {
    // the case where the id is invalid (i.e. malformed)
    // is handled in our error handler middleware.
    return res.status(404).json({ error: "blog not found" });
  }

  const comment = new Comment(req.body);
  comment.blog = blogOfComment._id;
  const savedComment = await comment.save();

  // the first argument of populate() corresponds to the
  // 'blog' path in the 'comment' model btw.
  await savedComment.populate("blog", { comments: 0 });

  blogOfComment.comments = blogOfComment.comments.concat(savedComment._id);
  await blogOfComment.save();

  res.status(201).json(savedComment);
});

blogsRouter.delete("/:id", async (req, res) => {
  // the user identified by the token, who wants to delete
  // the blog with the given id (so it could be a
  // user who is not authorized to do so)
  const user = req.user;
  const blogId = req.params.id;
  const blogToDelete = await Blog.findById(blogId);
  if (!blogToDelete) {
    // the case where the id is invalid (i.e. malformed)
    // is handled in our error handler middleware.
    return res.status(404).json({ error: "blog not found" });
  }

  // if you don't use toString() for both ObjectIds, we
  // need to compare them with `.equals()`, NOT `!==`
  if (blogToDelete.user.toString() !== user._id.toString()) {
    return res.status(401).json({ error: "unauthorized operation" });
  }

  user.blogs = user.blogs.filter(
    (blog) => blog._id.toString() !== blogToDelete._id.toString(),
  );
  await user.save();
  await blogToDelete.deleteOne();
  res.status(204).end();
});

blogsRouter.put("/:id", async (req, res) => {
  const blogId = req.params.id;
  const newBlogValues = req.body;
  const blogToUpdate = await Blog.findById(blogId);
  if (!blogToUpdate) {
    return res.status(404).json({ error: "blog not found" });
  }

  blogToUpdate.title = newBlogValues.title;
  blogToUpdate.author = newBlogValues.author;
  blogToUpdate.url = newBlogValues.url;
  blogToUpdate.likes = newBlogValues.likes;
  const updatedBlog = await blogToUpdate.save();
  res.json(updatedBlog);
});

module.exports = blogsRouter;
