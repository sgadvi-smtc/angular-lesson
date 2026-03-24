import { increment } from "./counter.action";
import { createReducer, on } from "@ngrx/store";
import { decrement } from "./counter.action";
import { reset } from "./counter.action";
import { initialState } from "./counter.state";

export const counterReducer = createReducer(
  initialState,
  on(increment, (state) => ({ ...state, counter: state.counter + 1 })),
  on(decrement, (state) => ({ ...state, counter: state.counter - 1 })),
  on(reset, (state) => ({ ...state, counter: 0 }))
);

