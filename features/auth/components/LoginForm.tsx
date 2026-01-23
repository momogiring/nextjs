'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/lib/hooks/redux';
import { login } from '../store/authSlice';
import { useLoginMutation } from '../api/authApi';

export default function LoginForm() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();
  const router = useRouter();
  
  // RTK Query Hook 사용
  const [loginMutation, { isLoading, error }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // RTK Query mutation 실행
      const result = await loginMutation({ id, password });

      console.log(result.data);
      
      // 응답 데이터 확인
      if (result.data && result.data.success && result.data.user) {
        // 로그인 성공 - Redux Store 업데이트
        dispatch(login({ 
          id: result.data.user.id, 
          name: result.data.user.name 
        }));
        router.push('/');
      } else {
        // 로그인 실패 (서버에서 success: false 반환)
        console.error('로그인 실패:', result.data?.message);
      }
    } catch (err) {
      // 네트워크 에러 등
      console.error('로그인 요청 실패:', err);
    }
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {/* 에러 메시지 표시 */}
      {error && (
        <div className="rounded-md bg-red-50 p-4 text-red-800">
          {'data' in error ? (error.data as { message?: string })?.message : '로그인 요청에 실패했습니다.'}
        </div>
      )}
      
      <div className="space-y-4">
        <div>
          <label htmlFor="id" className="block text-sm font-medium text-gray-700">
            ID
          </label>
          <input
            id="id"
            name="id"
            type="text"
            required
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
            placeholder="ID를 입력하세요"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            비밀번호
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
            placeholder="비밀번호를 입력하세요"
          />
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="group relative flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? '로그인 중...' : '로그인'}
        </button>
      </div>
    </form>
  );
}