import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../redux/counter/counterSlice';
import usersReducer from '../redux/users/usersSlice';
import contactsReducer from '../redux/contacts/contactsSlice'

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        users: usersReducer,
        contacts: contactsReducer
    }
})

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store