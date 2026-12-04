import { createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import type { CounterState } from './counterTypes'
import { incrementAction, decrementAction, incrementByAmountAction } from './counterActions';


// Define the initial state using that type 
const initialState: CounterState = {
  value: 0
}

export const counterSlice = createSlice({
  name: 'counter',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    increment: incrementAction,
    decrement: decrementAction, 
    // Use the PayloadAction type to declare the contents of `action.payload`
    incrementByAmount: incrementByAmountAction
  }
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = counterSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state: RootState) => state.counter.value 

export default counterSlice.reducer 