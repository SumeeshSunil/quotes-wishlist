import { createSlice } from "@reduxjs/toolkit";

const quotesSlice = createSlice({

    name: "quotes",
    initialState: { 
        quotes: [],
        loading: false,
        error: null
     },
     reducers: {

        setQuotes: (state, action) => {
             
            state.quotes = action.payload
        }   
     }
})

export const {setQuotes} = quotesSlice.actions

export default quotesSlice.reducer