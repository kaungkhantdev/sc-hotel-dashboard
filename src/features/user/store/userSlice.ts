import { createSlice } from '@reduxjs/toolkit';
import type { User } from '../type';

type UserState = {
    user: User | null;
};
  
const initialState: UserState = {
    user: null,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        addUserProfile(state, action) {
            state.user = action.payload;
        },
    }
});

export const userActions = userSlice.actions;

export default userSlice.reducer;