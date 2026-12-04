import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { findUserByEmail, registerUser } from '../../api/endpoints'
import type { User, LoginInput, UserInput } from '../../types/types'

const STORAGE_KEY = 'contacts_app_user'; // для localStorage

interface UsersState {
  currentUser: User | null;
  isLoading: boolean;
  error: string | null;
};

// вспомогательная функция загрузки пользователя при старте из localStorage
const loadUserFromStorage = (): User | null => { 
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as User) : null;
  }
  catch { 
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

const initialState: UsersState = {
  currentUser: loadUserFromStorage(),
  isLoading: false,
  error: null
};

// поиск пользователья по почте 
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

// Thunk для регистрации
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
    },
    logoutUser: (state) => { 
      state.currentUser = null;
      state.error = null;
      localStorage.removeItem(STORAGE_KEY);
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
        localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload));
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
        localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload));
      })

      .addCase(registerUserThunk.rejected, (state, action) => { 
        state.isLoading = false;
        state.error =  (action.payload as string) || action.error.message || 'Registration error';
      })
  }
})

export const { clearUserError, logoutUser } = usersSlice.actions;

export default usersSlice.reducer;