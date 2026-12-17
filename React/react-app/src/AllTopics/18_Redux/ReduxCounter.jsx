/* eslint-disable no-unused-vars */
import { configureStore, createSlice } from '@reduxjs/toolkit'
import { Provider } from 'react-redux';
import Counter from './Counter';
import React from 'react'


//! STEP 2 -- Create a Slice
const counterSlice = createSlice({
    name: "counter",
    initialState: 0,
    reducers: {
        incre : (prevState, action)=>{
           // return prevState + 1;
           return prevState + action.payload;
        },
        decre : (prevState, action)=>{
            return prevState - 1;
        },
        reset : (prevState, action)=>{
            return (prevState = 0);
        },
    },
});

export let {incre, decre, reset} = counterSlice.actions;


//! STEP 1 -- Create a Store
const myStore = configureStore({
    reducer : {
        counter : counterSlice.reducer,
    }
})











const ReduxCounter = () => {
  return  <Provider store={myStore}>
    <Counter />
  </Provider>
  
}

export default ReduxCounter