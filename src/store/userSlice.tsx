import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

// API base URL
const API_URL = 'http://localhost:3000/api/';

// User type
interface User {
  id: string;
  name: string;
  email: string;
}

// Slice state type
interface UserState {
  items: User[];
  loading: boolean;
  error: string | null;
}

// Async Thunks

// Create a new user
export const createUser = createAsyncThunk<User, Partial<User>>(
  'users/create',
  async (userData) => {
    const response = await axios.post(API_URL + 'users', userData);
    return response.data; // returns the new user with an ID
  }
);

// Fetch all users
export const fetchUsers = createAsyncThunk<User[]>(
  'users/fetchAll',
  async () => {
    const response = await axios.get(API_URL + 'users');
    return response.data;
  }
);

// Initial state
const initialState: UserState = {
  items: [],
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // optional sync actions
    resetError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // CREATE USER
    builder.addCase(createUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(createUser.fulfilled, (state, action: PayloadAction<User>) => {
      state.loading = false;
      state.items.push(action.payload); // Add new user to items
    });
    builder.addCase(createUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to create user';
    });

    // FETCH USERS
    builder.addCase(fetchUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
      state.loading = false;
      state.items = action.payload; // Replace items with fetched users
    });
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to fetch users';
    });
  },
});

// Export actions and reducer
export const { resetError } = userSlice.actions;
export default userSlice.reducer;
