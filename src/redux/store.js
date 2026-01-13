import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './feature/couterSlice'
const store = configureStore({
    reducer: {
        counter: counterReducer
    }
})

export default store;