import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Stack,
  Typography,
  Paper,
  Link,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import { useBlogsActions } from "../stores/blogsStore";
import { useNotificationActions } from "../stores/notificationStore";
import { useLoggedInUser } from "../stores/authStore";
import CommentList from "./CommentList";
import CommentForm from "./CommentForm";

const Blog = ({ blog }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const { deleteBlog, updateBlog } = useBlogsActions();
  const { setNotification } = useNotificationActions();

  // if `loggedInUser` is null, that means they are not logged in.
  const loggedInUser = useLoggedInUser();
  const navigate = useNavigate();

  // `blog` IS NEVER null BECAUSE OF HOW WE HANDLE
  // RENDERING IN App.jsx.

  const incrementLikes = async () => {
    const newBlogObj = { ...blog, likes: blog.likes + 1 };
    try {
      await updateBlog(newBlogObj);
    } catch (error) {
      console.error("ERROR in blog update:", error.message);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteBlog(blog);
      setNotification("Blog deleted successfully", "success");
      setOpenDialog(false);
      navigate("/");
    } catch (error) {
      console.error("ERROR in blog deletion:", error.message);
      setNotification(`${error.response.data.error}`, "error");
    }
  };

  const hoverStyle = {
    "&:hover": {
      bgcolor: "rgba(0, 0, 0, 0.1)",
    },
  };
  const colorStyle = {
    color: "rgba(0, 0, 0, 0.6)",
  };
  const buttonStyle = {
    width: 90,
    fontWeight: 600,
  };

  return (
    <Paper elevation={3} sx={{ mt: 2, p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="h5">{blog.title}</Typography>

        <Typography sx={colorStyle}>by {blog.author}</Typography>

        {/* noreferrer includes noopener behavior in modern browsers;
         * using noopener for compatibility with older browsers.
         */}
        <Link href={blog.url} target="_blank" rel="noopener noreferrer">
          {blog.url}
        </Link>

        <Typography sx={colorStyle} variant="body2">
          Added by {blog.user.name}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography sx={{ mr: 1 }}>{blog.likes} likes</Typography>

          {loggedInUser && (
            <Button
              variant="outlined"
              onClick={incrementLikes}
              sx={buttonStyle}
            >
              like
            </Button>
          )}

          {loggedInUser && blog.user.username === loggedInUser.username && (
            <Button
              variant="outlined"
              color="error"
              onClick={() => setOpenDialog(true)}
              sx={buttonStyle}
            >
              remove
            </Button>
          )}
        </Stack>

        <Typography variant="h5">comments</Typography>

        <CommentForm blogId={blog.id} />

        {blog.comments.length === 0 ? (
          <Typography variant="body1">No comments.</Typography>
        ) : (
          <CommentList comments={blog.comments} />
        )}
      </Stack>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Remove blog</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Remove blog <strong>{blog.title}</strong> by {blog.author}?
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button
            autoFocus
            onClick={() => setOpenDialog(false)}
            sx={hoverStyle}
          >
            cancel
          </Button>
          <Button color="error" variant="contained" onClick={handleDelete}>
            remove
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default Blog;
