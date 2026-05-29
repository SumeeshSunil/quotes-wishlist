import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "./wishlistSlice"
import quotesReducer from "./quotesSlice"


const savedWishlist = JSON.parse(localStorage.getItem('wishlist')) || []

export const store = configureStore({
    reducer: {

        'wishlist': wishlistReducer,
        'quotes': quotesReducer
    },
    preloadedState: {

        wishlist:savedWishlist
    
    }
})

store.subscribe(() => {
    localStorage.setItem('wishlist', JSON.stringify(store.getState().wishlist))
})