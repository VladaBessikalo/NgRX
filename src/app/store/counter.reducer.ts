import { createReducer, on } from '@ngrx/store';
import { increment } from './counter.actions';

const initialState = 0;

export const counterReducer = createReducer(
  initialState,
  on(increment, (state) => state + 1)
);

// old way for create reducer
// export function counterReducer(state = initialState) {
//   return state;
// }
