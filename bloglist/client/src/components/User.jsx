import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Card,
} from "@mui/material";

const User = ({ user }) => (
  <Box>
    <Typography variant="h4" gutterBottom>
      {user.name}
    </Typography>

    <Typography variant="h6" gutterBottom>
      added blogs
    </Typography>

    {user.blogs.length === 0 ? (
      <Typography variant="body1">No blogs added.</Typography>
    ) : (
      <List sx={{ display: "grid" }}>
        {user.blogs.map((blog) => (
          <ListItem key={blog.id}>
            <Card
              sx={{
                width: "100%",
                px: 1,
                py: 1,
                borderLeft: 10,
                borderLeftColor: "primary.main",
                bgcolor: "lightgrey",
                borderRadius: 2,
              }}
            >
              <ListItemText primary={blog.title} />
            </Card>
          </ListItem>
        ))}
      </List>
    )}
  </Box>
);

export default User;
