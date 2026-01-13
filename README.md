🧠 Redux Toolkit – Quick Learning Notes 
📌 What is Redux Toolkit (RTK)?

Redux Toolkit is the official, recommended way to write Redux logic.
It reduces boilerplate and makes state management simple, predictable, and scalable.

❓ Why Redux Toolkit?

Traditional Redux had:

Too much boilerplate

Many files (actions, reducers, constants)

Complex setup

Redux Toolkit solves this by:

Providing createSlice

Auto-generating actions

Built-in support for async logic

Immutable updates using Immer

📦 Installation
npm install @reduxjs/toolkit react-redux

🏗️ Core Concepts
1️⃣ Store

The global state container.

import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

2️⃣ Slice

A slice contains:

Initial state

Reducers

Auto-generated actions

import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1; // mutable-looking, actually immutable
    },
    decrement: (state) => {
      state.value -= 1;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;

3️⃣ Provider (Connect Redux to React)
import { Provider } from "react-redux";
import { store } from "./store";

<Provider store={store}>
  <App />
</Provider>

4️⃣ useSelector (Read State)
import { useSelector } from "react-redux";

const count = useSelector((state) => state.counter.value);

5️⃣ useDispatch (Update State)
import { useDispatch } from "react-redux";
import { increment } from "./counterSlice";

const dispatch = useDispatch();
dispatch(increment());

🔄 Async Actions (API Calls)
createAsyncThunk

Used for async logic like API calls.

import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    return res.json();
  }
);

Handling Async States in Slice
extraReducers: (builder) => {
  builder
    .addCase(fetchUsers.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.users = action.payload;
    })
    .addCase(fetchUsers.rejected, (state) => {
      state.loading = false;
      state.error = "Failed to fetch users";
    });
}

📁 Recommended Folder Structure
src/
 ├── app/
 │    └── store.js
 ├── features/
 │    └── counter/
 │         ├── counterSlice.js
 └── App.js

🧠 Important Notes

Redux Toolkit uses Immer internally

You can write "mutating" code safely

Always keep logic inside slices

Keep Redux state minimal

✅ When to Use Redux Toolkit?

Use RTK when:

Multiple components share state

State needs to persist across pages

App complexity increases

Avoid RTK for:

Simple local state (use useState)

🎯 Interview One-Liners

Redux Toolkit is the official abstraction over Redux

createSlice reduces boilerplate

RTK uses Immer for immutability

createAsyncThunk handles async logic

🚀 Summary

Redux Toolkit makes Redux:
✔ Simpler
✔ Cleaner
✔ Scalable
✔ Production-ready
