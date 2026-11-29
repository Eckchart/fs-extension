import { useEffect } from "react";
import blogService from "./services/blogs";
import LoginForm from "./components/LoginForm";
import { Routes, Route, Link, useNavigate, useMatch } from "react-router-dom";
import BlogList from "./components/BlogList";
import Blog from "./components/Blog";
import BlogForm from "./components/BlogForm";
import Notification from "./components/Notification";
import {
  Typography,
  Container,
  AppBar,
  Toolbar,
  Button,
  Box,
} from "@mui/material";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFoundPage from "./components/NotFoundPage";
import UserList from "./components/UserList";
import User from "./components/User";
import { useBlogs, useBlogsActions } from "./stores/blogsStore";
import { useLoggedInUser, useAuthActions } from "./stores/authStore";
import { useUsers, useUsersActions } from "./stores/usersStore";

const App = () => {
  const blogs = useBlogs();
  const users = useUsers();
  const { initializeBlogs } = useBlogsActions();
  const { initializeUsers } = useUsersActions();
  const loggedInUser = useLoggedInUser();
  const { logout } = useAuthActions();
  const navigate = useNavigate();
  const blogMatch = useMatch("/blogs/:id");
  const userMatch = useMatch("/users/:id");

  useEffect(() => {
    // if initializeBlogs() fails, `blogs` will remain `null`, so
    // you may want to represent this error state separately
    // at some point.
    initializeBlogs();
  }, [initializeBlogs]);

  useEffect(() => {
    // if initializeUsers() fails, `users` will remain `null`, so
    // you may want to represent this error state separately
    // at some point.
    initializeUsers();
  }, [initializeUsers]);

  useEffect(() => {
    blogService.setToken(loggedInUser?.token || null);
  }, [loggedInUser]);

  if (!loggedInUser && window.localStorage.getItem("loggedInUser")) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const blog =
    blogMatch && blogs !== null
      ? blogs.find((blog) => blog.id === blogMatch.params.id)
      : null;

  const user =
    userMatch && users !== null
      ? users.find((user) => user.id === userMatch.params.id)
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
          <Typography
            component={Link}
            to="/"
            variant="h5"
            sx={{
              color: "inherit",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            Blog App
          </Typography>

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

            <Button
              color="inherit"
              component={Link}
              to="/users"
              sx={toolbarButtonStyle}
            >
              users
            </Button>

            {loggedInUser && (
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

            {!loggedInUser && (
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

          <Route path="/login" element={<LoginForm />} />

          <Route path="/" element={<BlogList />} />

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

          <Route path="/users" element={<UserList />} />

          <Route
            path="/users/:id"
            element={
              users === null ? null : user ? (
                <User user={user} />
              ) : (
                <NotFoundPage />
              )
            }
          />

          {loggedInUser && (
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
