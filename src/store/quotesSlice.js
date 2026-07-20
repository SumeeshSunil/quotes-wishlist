import { createSlice } from "@reduxjs/toolkit";

const quotesSlice = createSlice({

    name: "quotes",
    initialState: { 
        quotes: [],
     },
     reducers: {

        setQuotes: (state, action) => {
             
            state.quotes = action.payload
        }   
     }
})

export const {setQuotes} = quotesSlice.actions

export default quotesSlice.reducer