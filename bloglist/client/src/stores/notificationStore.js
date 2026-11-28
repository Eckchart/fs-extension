import { create } from "zustand";

let notificationTimeout;

const useNotificationStore = create((set) => ({
  notification: {
    message: null,
    type: null,
  },

  actions: {
    setNotification: (message, type) => {
      clearTimeout(notificationTimeout);

      set(() => ({ notification: { message, type } }));

      notificationTimeout = setTimeout(() => {
        set(() => ({
          notification: { message: null, type: null },
        }));
        notificationTimeout = undefined;
      }, 5000);
    },
  },
}));

const useNotification = () =>
  useNotificationStore((state) => state.notification);

const useNotificationActions = () =>
  useNotificationStore((state) => state.actions);

export { useNotification, useNotificationActions };
