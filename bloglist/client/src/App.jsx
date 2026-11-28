import { useEffect } from "react";
import blogService from "./services/blogs";
import LoginForm from "./components/LoginForm";
import { Routes, Route, Link, useNavigate, useMatch } from "react-router-dom";
import BlogList from "./components/BlogList";
import Blog from "./components/Blog";
import BlogForm from "./components/BlogForm";
import Notification from "./components/Notification";
import { Container, AppBar, Toolbar, Button, Box } from "@mui/material";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFoundPage from "./components/NotFoundPage";
import { useBlogs, useBlogsActions } from "./stores/blogsStore";
import { useUser, useUserActions } from "./stores/userStore";

const App = () => {
  const blogs = useBlogs();
  const { initializeBlogs } = useBlogsActions();
  const user = useUser();
  const { logout } = useUserActions();
  const navigate = useNavigate();
  const match = useMatch("/blogs/:id");

  useEffect(() => {
    // if initialize() fails, `blogs` will remain `null`, so
    // you may want to represent this error state separately
    // at some point.
    initializeBlogs();
  }, [initializeBlogs]);

  useEffect(() => {
    blogService.setToken(user?.token || null);
  }, [user]);

  if (!user && window.localStorage.getItem("loggedInUser")) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const blog =
    match && blogs !== null
      ? blogs.find((blog) => blog.id === match.params.id)
      : null;
  const toolbarButtonStyle = {
    "&:hover": {
      // bgcolor = MUI shorthand for backgroundColor
      bgcolor: "#1A2D3B",
    },
  };

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <h2>Blog App</h2>

          {/* Box is like div */}
          <Box sx={{ ml: "auto" }}>
            <Button
              color="inherit"
              component={Link}
              to="/"
              sx={toolbarButtonStyle}
            >
              blogs
            </Button>

            {user && (
              <>
                <Button
                  color="inherit"
                  component={Link}
                  to="/create"
                  sx={toolbarButtonStyle}
                >
                  new blog
                </Button>

                <Button
                  color="inherit"
                  onClick={handleLogout}
                  sx={toolbarButtonStyle}
                >
                  logout
                </Button>
              </>
            )}

            {!user && (
              <Button
                color="inherit"
                component={Link}
                to="/login"
                sx={toolbarButtonStyle}
              >
                login
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <ErrorBoundary>
        <Notification />

        <Routes>
          <Route path="*" element={<NotFoundPage />} />

          <Route path="/" element={blogs === null ? null : <BlogList />} />

          <Route path="/login" element={<LoginForm />} />

          <Route
            path="/blogs/:id"
            element={
              blogs === null ? null : blog ? (
                <Blog blog={blog} />
              ) : (
                <NotFoundPage />
              )
            }
          />

          {user && (
            <Route
              path="/create"
              element={
                // addBlog updates `blogs` so we should
                // check if `blogs === null` here too
                blogs === null ? null : <BlogForm />
              }
            />
          )}
        </Routes>
      </ErrorBoundary>
    </Container>
  );
};

export default App;
