import { create } from "zustand";
import loginService from "../services/login";

const useUserStore = create((set) => {
  const userObjJson = window.localStorage.getItem("loggedInUser");
  const user = userObjJson ? JSON.parse(userObjJson) : null;

  return {
    user,
    actions: {
      login: async (username, password) => {
        const userObj = await loginService.login({ username, password });
        window.localStorage.setItem("loggedInUser", JSON.stringify(userObj));

        set({ user: userObj });
      },

      logout: () => {
        window.localStorage.removeItem("loggedInUser");
        set({ user: null });
      },
    },
  };
});

const useUser = () => useUserStore((state) => state.user);

const useUserActions = () => useUserStore((state) => state.actions);

export { useUser, useUserActions };
