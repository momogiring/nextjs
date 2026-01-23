'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/lib/hooks/redux';
import { useLocale, useTranslations } from 'next-intl';
import { login } from '../store/authSlice';
import { useLoginMutation } from '../api/authApi';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export default function LoginForm() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const t = useTranslations('auth');
  const locale = useLocale();
  
  const [loginMutation, { isLoading, error }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const result = await loginMutation({ id, password });

      if (result.data && result.data.success && result.data.user) {
        dispatch(login({ 
          id: result.data.user.id, 
          name: result.data.user.name 
        }));
        router.push(`/${locale}`);
      } else {
        console.error('로그인 실패:', result.data?.message);
      }
    } catch (err) {
      console.error('로그인 요청 실패:', err);
    }
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {error && (
        <div className="rounded-md bg-destructive/10 p-4 text-destructive border border-destructive/20">
          {t('loginFailed')}
        </div>
      )}
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="id">
            {t('id')}
          </Label>
          <Input
            id="id"
            name="id"
            type="text"
            required
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder={t('idPlaceholder')}
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="password">
            {t('password')}
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('passwordPlaceholder')}
            className="mt-1"
          />
        </div>
      </div>

      <div>
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? t('loginLoading') : t('loginButton')}
        </Button>
      </div>
    </form>
  );
}