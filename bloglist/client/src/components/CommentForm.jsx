import { Box, TextField, Button } from "@mui/material";
import { useState } from "react";
import { useNotificationActions } from "../stores/notificationStore";
import { useBlogsActions } from "../stores/blogsStore";

const CommentForm = ({ blogId }) => {
  const [newComment, setNewComment] = useState("");
  const { setNotification } = useNotificationActions();
  const { addCommentToBlog } = useBlogsActions();

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    try {
      await addCommentToBlog(blogId, { content: newComment });
      setNotification("Comment added successfully", "success");
      setNewComment("");
    } catch (error) {
      console.error("ERROR when adding comment:", error.message);
      setNotification(`${error.response.data.error}`, "error");
    }
  };

  return (
    <Box>
      <form
        onSubmit={handleCommentSubmit}
        style={{ display: "flex", alignItems: "center", gap: 8 }}
      >
        <TextField
          required
          type="text"
          label="content"
          placeholder="add a comment"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />

        <Button type="submit" variant="contained" sx={{ height: 55 }}>
          add comment
        </Button>
      </form>
    </Box>
  );
};

export default CommentForm;
