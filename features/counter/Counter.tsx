'use client';

import { useAppSelector, useAppDispatch } from '@/lib/hooks/redux';
import { increment, decrement, incrementByAmount, reset } from './counterSlice';

export default function Counter() {
  // 1. 상태 읽기
  const count = useAppSelector((state) => state.counter.value);
  
  // 2. 상태 변경 함수 가져오기
  const dispatch = useAppDispatch();

  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <h1 className="text-2xl font-bold">카운터 예제</h1>
      
      {/* 3. 상태 표시 */}
      <div className="text-4xl font-bold">{count}</div>
      
      {/* 4. 버튼들 - dispatch로 액션 호출 */}
      <div className="flex gap-2">
        <button
          onClick={() => dispatch(decrement())}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          -1
        </button>
        <button
          onClick={() => dispatch(reset())}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          리셋
        </button>
        <button
          onClick={() => dispatch(increment())}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          +1
        </button>
        <button
          onClick={() => dispatch(incrementByAmount(5))}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          +5
        </button>
      </div>
    </div>
  );
}