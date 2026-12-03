// мемоизированный селектор (компоннет перерендерится только если значение изменилось)
import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

// получает сам объект counter
const getCounterObj = (stateL: RootState) => stateL.counter;

export const counterSelector = createSelector(
    getCounterObj,
    (state) => state.value
)