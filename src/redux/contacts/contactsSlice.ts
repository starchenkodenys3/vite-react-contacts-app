import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getContacts, createContact, updateContact, deleteContact } from '../../api/endpoints'
import { logoutUser } from '../users/usersSlice';
import type { Contact, ContactInput } from '../../types/types'

interface ContactsState { 
  items: Contact[];
  isLoading: boolean;
  isSubmitting: boolean;
  deletingId: string | null;
  error: string | null;
}

const initialState: ContactsState = {
  items: [],
  isLoading: false,
  isSubmitting: false,
  deletingId: null,
  error: null
}

// список контактов
export const fetchContacts = createAsyncThunk('contacts/fetchContacts', getContacts);

// создание контакта
export const addContactThunk = createAsyncThunk(
  'contacts/addContactThunk',
  async (newContact: ContactInput, { rejectWithValue }) => { 
    try {
      return await createContact(newContact);
    }
    catch (err) {
      if (err instanceof Error) { 
        return rejectWithValue(err.message);
      }
      return rejectWithValue('Contact creating error!');
     }
  }
)

// обноволени контакта
export const editContactThunk = createAsyncThunk(
  'contacts/editContactThunk',
  updateContact
)

// удаление контакта
export const removeContactThunk = createAsyncThunk(
  'contacts/removeContactThunk',
  deleteContact
)

// СЛАЙС
export const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    clearContactsError: (state) => { 
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // для очистки списка контактов при logout
      .addCase(logoutUser, (state) => { 
        state.items = [];
        state.error = null;
      })

      // список
      .addCase(fetchContacts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => { 
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || action.error.message || 'Unknown list loading error';
      })

      // добавление
      .addCase(addContactThunk.pending, (state) => { 
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(addContactThunk.fulfilled, (state, action) => { 
        state.isSubmitting = false;
        state.items.push(action.payload);
      })
      .addCase(addContactThunk.rejected, (state, action) => { 
        state.isSubmitting = false;
        state.error = (action.payload as string) || action.error.message || 'Failed to add contact';
      })

      // обновление
      .addCase(editContactThunk.pending, (state) => { 
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(editContactThunk.fulfilled, (state, action) => { 
        state.isSubmitting = false;
        const idx = state.items.findIndex((item) => item.id === action.payload.id);
        if (idx !== -1) { 
          state.items[idx] = action.payload;
        }
      })
      .addCase(editContactThunk.rejected, (state, action) => { 
        state.isSubmitting = false;
        state.error = (action.payload as string) || action.error.message || 'Unknown update error';
      })

    // удаление 
      .addCase(removeContactThunk.pending, (state, action) => {
        state.isSubmitting = true;
        state.deletingId = action.meta.arg;  // id переданный в removeContactThunk(id)
        state.error = null;
      })
      .addCase(removeContactThunk.fulfilled, (state, action) => { 
        state.isSubmitting = false;
        state.deletingId = null;
        state.items = state.items.filter((item) => item.id !== action.meta.arg);
      })
      .addCase(removeContactThunk.rejected, (state, action) => {
        state.isSubmitting = false;
        state.deletingId = null;
        state.error = (action.payload as string) || action.error.message || 'Unknown deleting error';
      })

  }
})

export const { clearContactsError } = contactsSlice.actions; 
export default contactsSlice.reducer;