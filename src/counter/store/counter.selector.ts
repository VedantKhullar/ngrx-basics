import { createSelector } from "@ngrx/store";

const selectCounterState = (state: any) => state.counter;
export const countSelector = createSelector(
    selectCounterState,
    (state) => state 
)