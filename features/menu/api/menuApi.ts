import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface UserPermissions {
  allowedMenus: string[]; // 허용된 메뉴 ID 배열
  // 예: ['dashboard', 'access-control', 'access-control-card-users', ...]
}

export const menuApi = createApi({
  reducerPath: 'menuApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
  }),
  endpoints: (builder) => ({
    getUserPermissions: builder.query<UserPermissions, void>({
      query: () => '/user/permissions',
    }),
  }),
});

export const { useGetUserPermissionsQuery } = menuApi;