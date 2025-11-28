import { defineStore } from 'pinia';
import type { IUser } from '~/types/user';

type TAuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: IUser | null;
};

export const useAuthStore = defineStore('auth', {
  state: (): TAuthState => ({
    accessToken: null,
    refreshToken: null,
    user: null
  }),

  getters: {
    isAdmin: state => state.user?.role === 'admin'
  },

  actions: {
    setTokens({ accessToken, refreshToken }: { accessToken: string; refreshToken: string }) {
      this.accessToken = accessToken;
      this.refreshToken = refreshToken;
    },

    setUser(user: IUser) {
      this.user = user;
    },

    logout() {
      const nuxtApp = useNuxtApp();

      this.accessToken = null;
      this.refreshToken = null;
      this.user = null;

      nuxtApp.payload.data = {};
      nuxtApp.static.data = {};
    }
  },

  persist: { pick: ['accessToken', 'refreshToken'] }
});
