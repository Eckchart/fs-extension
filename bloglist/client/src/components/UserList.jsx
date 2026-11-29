import { useUsers } from "../stores/usersStore";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableCell,
  TableRow,
  TableBody,
} from "@mui/material";

const UserList = () => {
  const users = useUsers();

  if (users === null) {
    return null;
  }

  const tableHeadStyle = {
    "& .MuiTableCell-root": {
      fontWeight: "bold",
    },
  };

  return (
    <Box>
      <Typography variant="h4">Users</Typography>

      <TableContainer>
        <Table>
          <TableHead sx={tableHeadStyle}>
            <TableRow>
              <TableCell>Name</TableCell>

              <TableCell>Username</TableCell>

              <TableCell>Blogs created</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((user) => (
              <TableRow key={user.username}>
                <TableCell>
                  <Link to={`/users/${user.id}`}>{user.name}</Link>
                </TableCell>

                <TableCell>{user.username}</TableCell>

                <TableCell>{user.blogs.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default UserList;
