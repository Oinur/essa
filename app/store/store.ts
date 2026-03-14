import { configureStore } from "@reduxjs/toolkit";
import shoppingCart from './shoppingCart/shoppingCart-slice';
import signUsers from './user/user-slice';

export const store = configureStore({
    reducer: {
         shoppingCart : shoppingCart,
         sign : signUsers
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispath = typeof store.dispatch