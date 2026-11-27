import { create } from "zustand";

const useNotificationStore = create((set) => ({
  notification: {
    message: null,
    type: null,
  },

  actions: {
    setNotification: (message, type) => {
      set(() => ({
        notification: { message, type },
      }));
      setTimeout(() => {
        set(() => ({
          notification: { message: null, type: null },
        }));
      }, 5000);
    },
  },
}));

const useNotification = () =>
  useNotificationStore((state) => state.notification);

const useNotificationActions = () =>
  useNotificationStore((state) => state.actions);

export { useNotification, useNotificationActions };
