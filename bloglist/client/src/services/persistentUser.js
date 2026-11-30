import axios from "axios";
const baseUrl = "/api/login";

const getUser = () => {
  const userObjJson = window.localStorage.getItem("loggedInUser");
  return userObjJson ? JSON.parse(userObjJson) : null;
};

// login
const saveUser = async (credentials) => {
  const response = await axios.post(baseUrl, credentials);
  const userObj = response.data;
  window.localStorage.setItem("loggedInUser", JSON.stringify(userObj));
  return userObj;
};

// logout
const removeUser = () => {
  window.localStorage.removeItem("loggedInUser");
};

export default { getUser, saveUser, removeUser };
