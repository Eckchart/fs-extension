import { Box, Typography, List, ListItem, ListItemText } from "@mui/material";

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
      <List>
        {user.blogs.map((blog) => (
          <ListItem key={blog.id}>
            <ListItemText>{blog.title}</ListItemText>
          </ListItem>
        ))}
      </List>
    )}
  </Box>
);

export default User;
