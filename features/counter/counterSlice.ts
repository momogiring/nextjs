import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 1. 초기 상태 정의
interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

// 2. Slice 생성
const counterSlice = createSlice({
  name: 'counter',  // 이름 (액션 타입에 사용됨)
  initialState,     // 초기 상태
  reducers: {       // 상태 변경 함수들
    increment: (state) => {
      state.value += 1;  // 직접 수정해도 됨 (Immer가 처리)
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;  // payload로 값을 받음
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

// 3. 액션과 리듀서 export
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;
export default counterSlice.reducer;