import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { findUserByEmail, registerUser } from '../../api/endpoints'
import type { User, LoginInput, UserInput } from '../../types/types'

interface UsersState {
  currentUser: User | null;
  isLoading: boolean;
  error: string | null;
};

const initialState: UsersState = {
  currentUser: null,
  isLoading: false,
  error: null
};

// Экспортируем thunk, чтобы вызывать его в компоненте через dispatch
export const fetchUserByEmail = createAsyncThunk(
  'users/fetchUserByEmail',
  async (loginData: LoginInput, { rejectWithValue }) => { 
    try {
      const user = await findUserByEmail(loginData);

      if (!user) {
        return rejectWithValue('User with entered e-mail is not found. Please register!');
      }

      return user;
    }
    catch { 
      return rejectWithValue('Server connection error!');
    }
  } 
);

// 2. Thunk для регистрации (повторяет логику проверки email из LoginPage)
export const registerUserThunk = createAsyncThunk(
  'users/registerUserThunk',
  async (userData: UserInput, { rejectWithValue }) => { 
    try {
      const existinUser = await findUserByEmail({ email: userData.email });
      if (existinUser) { 
        return rejectWithValue('This e-mail already exists!');
      }

      return await registerUser(userData);
    }
    catch(err){ 
      if (err instanceof Error) { 
        return rejectWithValue(err.message);
      }
      return rejectWithValue('Registration failed!');
    }
  }
);


export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUserError: (state) => { 
      state.error = null;
    }

  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserByEmail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(fetchUserByEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentUser = action.payload;
      })

      .addCase(fetchUserByEmail.rejected, (state, action) => { 
        state.isLoading = false;
        state.error =  (action.payload as string) || action.error.message || 'Unknown error';
      })

    // регистрация 
      .addCase(registerUserThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(registerUserThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentUser = action.payload;
      })

      .addCase(registerUserThunk.rejected, (state, action) => { 
        state.isLoading = false;
        state.error =  (action.payload as string) || action.error.message || 'Registration error';
      })
  }
})

export const { clearUserError } = usersSlice.actions;

export default usersSlice.reducer;