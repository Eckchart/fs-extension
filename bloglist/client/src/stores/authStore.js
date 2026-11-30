import { create } from "zustand";
import persistentUser from "../services/persistentUser";

const useAuthStore = create((set) => {
  const loggedInUser = persistentUser.getUser();

  return {
    loggedInUser,

    actions: {
      login: async (username, password) => {
        const userObj = await persistentUser.saveUser({ username, password });

        set({ loggedInUser: userObj });
      },

      logout: () => {
        persistentUser.removeUser();
        set({ loggedInUser: null });
      },
    },
  };
});

const useLoggedInUser = () => useAuthStore((state) => state.loggedInUser);

const useAuthActions = () => useAuthStore((state) => state.actions);

export { useLoggedInUser, useAuthActions };
