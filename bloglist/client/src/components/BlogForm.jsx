import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Stack } from "@mui/material";
import { useBlogsActions } from "../stores/blogsStore";
import { useNotificationActions } from "../stores/notificationStore";

const BlogForm = () => {
  const [blogAttributes, setBlogAttributes] = useState({
    title: "",
    author: "",
    url: "",
  });
  const { addBlog } = useBlogsActions();
  const { setNotification } = useNotificationActions();
  const navigate = useNavigate();

  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    try {
      await addBlog(blogAttributes);
      setNotification(
        `A new blog '${blogAttributes.title}' by ` +
          `'${blogAttributes.author}' has been added`,
        "success",
      );
      setBlogAttributes({
        title: "",
        author: "",
        url: "",
      });
      navigate("/");
    } catch (error) {
      console.error("ERROR in blog creation:", error.message);
      setNotification(`${error.response.data.error}`, "error");
    }
  };

  return (
    <div>
      <h2>create new</h2>

      <form onSubmit={handleBlogSubmit}>
        <Stack spacing={2} sx={{ width: "400px", maxWidth: "100%" }}>
          <TextField
            required
            type="text"
            label="title"
            placeholder="Enter title"
            value={blogAttributes.title}
            onChange={(e) =>
              setBlogAttributes({ ...blogAttributes, title: e.target.value })
            }
          />

          <TextField
            required
            type="text"
            label="author"
            placeholder="Enter author"
            value={blogAttributes.author}
            onChange={(e) =>
              setBlogAttributes({ ...blogAttributes, author: e.target.value })
            }
          />

          <TextField
            required
            type="text"
            label="url"
            placeholder="Enter url"
            value={blogAttributes.url}
            onChange={(e) =>
              setBlogAttributes({ ...blogAttributes, url: e.target.value })
            }
          />
        </Stack>

        <div>
          <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
            create
          </Button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;
