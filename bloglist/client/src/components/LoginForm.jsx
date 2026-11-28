import { useState } from "react";
import { TextField, Button } from "@mui/material";
import { useNotificationActions } from "../stores/notificationStore";
import { useNavigate } from "react-router-dom";
import { useUserActions } from "../stores/userStore";

const LoginForm = () => {
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const { setNotification } = useNotificationActions();
  const { login } = useUserActions();
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(newUsername, newPassword);
      setNewUsername("");
      setNewPassword("");
      setNotification("Login successful", "success");
      navigate("/");
    } catch (error) {
      console.error("ERROR when logging in:", error.message);
      setNotification(`${error.response.data.error}`, "error");
    }
  };

  return (
    <div>
      <form onSubmit={handleLoginSubmit} style={{ marginTop: 10 }}>
        <TextField
          required
          type="text"
          label="username"
          placeholder="Enter username"
          value={newUsername}
          onChange={(e) => setNewUsername(e.target.value)}
        />{" "}
        <TextField
          required
          type="password"
          label="password"
          placeholder="Enter password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <div>
          <Button type="submit" variant="contained" sx={{ mt: "10px" }}>
            login
          </Button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
