import { Alert } from "@mui/material";
import { useNotification } from "../stores/notificationStore";

const Notification = () => {
  const notification = useNotification();

  if (notification.message === null) {
    return null;
  }

  return (
    <Alert
      style={{ marginTop: 10, marginBottom: 10 }}
      severity={notification.type}
    >
      {" "}
      {notification.message}{" "}
    </Alert>
  );
};

export default Notification;
