import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import authService from '../services/authService';
import tokenService from '../services/tokenService';

const getUserInfo = createAsyncThunk(
  'user/getUserInfo',
  async (_, thunkAPI) => {
    try {
      const user = JSON.parse(localStorage.getItem('demo_user'));
      if (user) return user;
      throw new Error('Chưa đăng nhập demo');
    } catch (error) {
      throw error;
    }
  }
);

const updateUserInfo = createAsyncThunk(
  'user/updateUser',
  async (data, thunkAPI) => {
    try {
      let user = JSON.parse(localStorage.getItem('demo_user'));
      if (user) {
        user = { ...user, ...data };
        localStorage.setItem('demo_user', JSON.stringify(user));
        return user;
      }
      throw new Error('Chưa đăng nhập demo');
    } catch (error) {
      throw error;
    }
  }
);

const removeUserInfo = createAsyncThunk(
  'user/removeUserInfo',
  async () => {
    localStorage.removeItem('demo_user');
    localStorage.removeItem('demo_access_token');
    localStorage.removeItem('demo_refresh_token');
    localStorage.removeItem('demo_provider');
    return true;
  }
);

const updateAvatar = createAsyncThunk(
  'user/updateAvatar',
  async (formData, thunkAPI) => {
    let user = JSON.parse(localStorage.getItem('demo_user'));
    if (user) {
      user.avatarUrl = formData?.avatarUrl || null;
      localStorage.setItem('demo_user', JSON.stringify(user));
      return { avatarUrl: user.avatarUrl };
    }
    throw new Error('Chưa đăng nhập demo');
  }
);

const deleteAvatar = createAsyncThunk(
  'user/deleteAvatar',
  async () => {
    let user = JSON.parse(localStorage.getItem('demo_user'));
    if (user) {
      user.avatarUrl = null;
      localStorage.setItem('demo_user', JSON.stringify(user));
      return { avatarUrl: null };
    }
    throw new Error('Chưa đăng nhập demo');
  }
);

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    isAuthenticated: false,
    currentUser: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getUserInfo.fulfilled, (state, action) => {
      state.isAuthenticated = true;
      state.currentUser = action.payload;
    });

    builder.addCase(updateUserInfo.fulfilled, (state, action) => {
      state.isAuthenticated = true;
      state.currentUser = action.payload;
    });

    builder.addCase(removeUserInfo.fulfilled, (state) => {
      state.isAuthenticated = false;
      state.currentUser = null;
    });

    builder.addCase(updateAvatar.fulfilled, (state, action) => {
      return {
        ...state,
        currentUser: {
          ...state.currentUser,
          avatarUrl: action.payload?.avatarUrl || null,
        },
      };
    });

    builder.addCase(deleteAvatar.fulfilled, (state, action) => {
      state.currentUser = {
        ...state.currentUser,
        avatarUrl: action.payload?.avatarUrl || null,
      };
    });
  },
});

const { reducer } = userSlice;

export default reducer;
export {
  getUserInfo,
  updateUserInfo,
  removeUserInfo,
  updateAvatar,
  deleteAvatar,
};
