import { create } from "zustand";

type User = {
  id: string | null;
  name: string;
  email?: string;
};

type UserStore = {
  user: User;
  setUser: (user: User) => void;
  clearUser: () => void;
};

export const useUserStore = create<UserStore>((set) => ({
  user: {
    id: null,
    name: "",
    email: "",
  },

  setUser: (user) =>
    set(() => ({
      user,
    })),

  clearUser: () =>
    set(() => ({
      user: {
        id: null,
        name: "",
        email: "",
      },
    })),
}));