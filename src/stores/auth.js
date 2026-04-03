import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    setUser(user) {
      this.user = user;
      localStorage.setItem("user", JSON.stringify(user));
    },

    loadUser() {
      const data = localStorage.getItem("user");
      this.user = data ? JSON.parse(data) : null;
    },

    logout() {
      this.user = null;
      localStorage.removeItem("user");
    },
  },
});
