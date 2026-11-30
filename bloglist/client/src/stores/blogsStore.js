import { create } from "zustand";
import blogService from "../services/blogs";

const useBlogsStore = create((set) => ({
  blogs: null,

  actions: {
    addBlog: async (blog) => {
      const addedBlog = await blogService.create(blog);

      // if state.blogs is null, an error is thrown
      set((state) => ({ blogs: [...state.blogs, addedBlog] }));
      return addedBlog;
    },

    initializeBlogs: async () => {
      const initBlogs = await blogService.getAll();

      set({ blogs: initBlogs });
    },

    deleteBlog: async (blogToDelete) => {
      await blogService.destroy(blogToDelete.id);

      set((state) => ({
        blogs: state.blogs.filter((blog) => blog.id !== blogToDelete.id),
      }));
    },

    updateBlog: async (updatedBlog) => {
      await blogService.update(updatedBlog);

      set((state) => ({
        blogs: state.blogs.map((blog) =>
          blog.id === updatedBlog.id ? updatedBlog : blog,
        ),
      }));
    },

    addCommentToBlog: async (blogToUpdateId, comment) => {
      const addedComment = await blogService.addComment(
        blogToUpdateId,
        comment,
      );
      set((state) => ({
        blogs: state.blogs.map((blog) =>
          blog.id === blogToUpdateId
            ? { ...blog, comments: [...blog.comments, addedComment] }
            : blog,
        ),
      }));
    },
  },
}));

const useBlogs = () => useBlogsStore((state) => state.blogs);

const useBlogsActions = () => useBlogsStore((state) => state.actions);

export { useBlogs, useBlogsActions };
