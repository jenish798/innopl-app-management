import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface User {
  id: string;
  email: string;
  name: string;
}

export const UserApi = createApi({
  reducerPath: 'userApi',
  baseQuery:  fetchBaseQuery({ baseUrl: 'https://691433c5f34a2ff1170eb395.mockapi.io/users' }),
  tagTypes: ['Users'],
  endpoints: (builder) => ({
    getCurrentUser: builder.query<User, void>({
      query: () => '',
      transformResponse: (response: any) => {
        const userId = localStorage.getItem('user');
        console.log("response", response);
        console.log("userId", userId);
        return response.find((user: { id: string }) => user.id === userId);
      },
      providesTags: ['Users'],
    }),

    updateUser: builder.mutation<void, { name: string; email: string }>({
      query: ({ name, email }) => ({
        url: '/' + localStorage.getItem('user'),
        method: 'PUT',
        body: { name, email },
      }),
      invalidatesTags: ['Users'],
    }),

  }),
});

export const {
  useGetCurrentUserQuery,
  useUpdateUserMutation,
} = UserApi;