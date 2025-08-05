import { createSlice } from '@reduxjs/toolkit';
import type { User } from '../type';

type UserState = {
    user: User | null;
};
  
const initialState: UserState = {
    user: null,
};

const userSlice = createSlice({
    name: 'user', // Keep this
    initialState,
    reducers: {
        setUser(state, action) { // More descriptive than 'addUser'
            state.user = action.payload;
        },
        clearUser(state) {
            state.user = null;
        }
    }
});

export const userActions = userSlice.actions;
export const userReducer = userSlice.reducer;