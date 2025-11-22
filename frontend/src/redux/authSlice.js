import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axios";
import { jwtDecode } from "jwt-decode";

// Helper function to decode token
const decodeToken = (token) => {
  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
};

// Get token from localStorage on load
const token = localStorage.getItem("token");
const decoded = token ? decodeToken(token) : null;

const initialState = {
  user: decoded ? { ...decoded, token } : null,
  loading: false,
  error: null,
};

// 🔹 Normalize error messages
const getErrorMessage = (err, fallback = "Something went wrong") => {
  if (err?.response?.data?.message) return err.response.data.message;
  if (typeof err === "string") return err;
  return fallback;
};

// ✅ Register User
export const registerUser = createAsyncThunk(
  "auth/register",
  async (formData, thunkAPI) => {
    try {
      const res = await API.post("/auth/register", formData);
      localStorage.setItem("token", res.data.token);
      return { ...jwtDecode(res.data.token), token: res.data.token };
    } catch (err) {
      return thunkAPI.rejectWithValue(getErrorMessage(err, "Registration failed"));
    }
  }
);

// ✅ Login User
export const loginUser = createAsyncThunk(
  "auth/login",
  async (formData, thunkAPI) => {
    try {
      const res = await API.post("/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      return { ...jwtDecode(res.data.token), token: res.data.token };
    } catch (err) {
      return thunkAPI.rejectWithValue(getErrorMessage(err, "Login failed"));
    }
  }
);

// ✅ Auth Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      localStorage.removeItem("token");
      state.user = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
