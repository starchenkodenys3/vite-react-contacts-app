import type { PayloadAction } from '@reduxjs/toolkit';
import type { CounterState } from './counterTypes';

export const incrementAction = (state: CounterState) => {
    state.value += 1;
};

export const decrementAction = (state: CounterState) => {
    state.value -= 1;
};

export const incrementByAmountAction = (state: CounterState, action: PayloadAction<number>) => {
    state.value += action.payload;
};