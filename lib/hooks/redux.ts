import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '@/lib/store/store';

// 타입이 적용된 dispatch와 selector hooks
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

