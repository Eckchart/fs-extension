import { create } from "zustand";
import loginService from "../services/login";

const useAuthStore = create((set) => {
  const userObjJson = window.localStorage.getItem("loggedInUser");
  const loggedInUser = userObjJson ? JSON.parse(userObjJson) : null;

  return {
    loggedInUser,

    actions: {
      login: async (username, password) => {
        const userObj = await loginService.login({ username, password });
        window.localStorage.setItem("loggedInUser", JSON.stringify(userObj));

        set({ loggedInUser: userObj });
      },

      logout: () => {
        window.localStorage.removeItem("loggedInUser");
        set({ loggedInUser: null });
      },
    },
  };
});

const useLoggedInUser = () => useAuthStore((state) => state.loggedInUser);

const useAuthActions = () => useAuthStore((state) => state.actions);

export { useLoggedInUser, useAuthActions };
