import { List, ListItem, ListItemText, Card } from "@mui/material";

const CommentList = ({ comments }) => (
  <List sx={{ display: "grid", gap: 1 }}>
    {comments.map((comment) => (
      <ListItem disablePadding key={comment.id}>
        <Card
          sx={{
            width: "100%",
            px: 1,
            py: 0.5,
            borderLeft: 10,
            borderLeftColor: "primary.main",
            bgcolor: "lightgrey",
            borderRadius: 2,
          }}
        >
          <ListItemText primary={comment.content} />
        </Card>
      </ListItem>
    ))}
  </List>
);

export default CommentList;
