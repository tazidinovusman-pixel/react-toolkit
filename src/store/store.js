
//redux toolkit - это официальная библиотека от команды Redux,
import { configureStore } from '@reduxjs/toolkit'
// import counterReducer from './counterSlice'
import { productReducer } from './productSlice'

const store = configureStore({
  reducer: {
    product: productReducer,
   
  }
});

export default store


