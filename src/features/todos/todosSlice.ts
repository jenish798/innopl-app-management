import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface Todo {
  id: number;
  taskname: string;
  completed: boolean;
}

export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery:  fetchBaseQuery({ baseUrl: 'https://691433c5f34a2ff1170eb395.mockapi.io/todos' }),
  tagTypes: ['Todos'],
  endpoints: (builder) => ({
    getTodos: builder.query<Todo[], void>({
      query: () => '',
      transformResponse: (response: any) => {
        const userId = localStorage.getItem('user');
        console.log("response", response);
        console.log("userId", userId);
        return response.filter((todo: { user_id: number }) => todo.user_id === Number(userId));
      },
      providesTags: ['Todos'],
    }),

    addTodo: builder.mutation<void, { taskname: string }>({
      query: ({ taskname }) => ({
        url: '',
        method: 'POST',
        body: { taskname, user_id: Number(localStorage.getItem('user')), completed: false },
      }),
      invalidatesTags: ['Todos'],
    }),

    toggleTodo: builder.mutation<void, { id: number, completed: boolean }>({
      query: ({ id, completed }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: { completed },
      }),
      invalidatesTags: ['Todos'],
    }),

        updateTodo: builder.mutation<void, { taskname: string, id: number }>({
      query: ({ id, taskname }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: { taskname },
      }),
      invalidatesTags: ['Todos'],
    }),

    deleteTodo: builder.mutation<void, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE', 
      }),
      invalidatesTags: ['Todos'],
    }),
    
  }),
});

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useToggleTodoMutation,
  useDeleteTodoMutation,
  useUpdateTodoMutation,
} = todosApi;
