

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
//promise pending, fulfilled, rejected 
// redux thunk - middleware для работы с асинхронными операциями в Redux.
export const fetchProducts = createAsyncThunk('fetchProducts/product', async () => {
    const response = await fetch('https://api.escuelajs.co/api/v1/products');
    const data = await response.json();
    return data;
})
const productSlice = createSlice({
    name: 'product',
    initialState: {
        items: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.items = action.payload;
        });
        builder.addCase(fetchProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    },


})
export const productReducer = productSlice.reducer
