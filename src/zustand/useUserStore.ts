import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:3000/api/";

export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: string;
}

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  createUser: (user: Omit<User, "id">) => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get(API_URL + "users");
      set({ users: res.data, loading: false });
    } catch (err: any) {
      set({ loading: false, error: err.message || "Failed to fetch users" });
    }
  },

  createUser: async (userData) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.post(API_URL + "users", userData);
      set((state) => ({ users: [...state.users, res.data], loading: false }));
    } catch (err: any) {
      set({ loading: false, error: err.message || "Failed to create user" });
    }
  },
}));
