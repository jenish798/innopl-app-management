import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import Layout from './layout/layout';
import LoadingSpinner from './components/LoadingSpinner';
import ProtectedRoute from './components/protectedRoute';

const Login = lazy(() => import('./pages/Login'));
const Profile = lazy(() => import('./features/profile/profile'));
const TodoList = lazy(() => import('./features/todos/TodoList'));

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Suspense fallback={<LoadingSpinner/>}>
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />

            <Route element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
              }>
            <Route path="/profile" element={<Profile />} />
            <Route path="/todos" element={<TodoList />} />
            </Route>

          </Routes>
        </Suspense>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
