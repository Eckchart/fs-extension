import { create } from "zustand";
import userService from "../services/users";

const useUsersStore = create((set) => ({
  users: null,

  actions: {
    addUsers: async (user) => {
      const addedUser = await userService.create(user);

      set((state) => ({ users: [...state.users, addedUser] }));
      return addedUser;
    },

    initializeUsers: async () => {
      const initUsers = await userService.getAll();

      set({ users: initUsers });
    },
  },
}));

const useUsers = () => useUsersStore((state) => state.users);

const useUsersActions = () => useUsersStore((state) => state.actions);

export { useUsers, useUsersActions };
