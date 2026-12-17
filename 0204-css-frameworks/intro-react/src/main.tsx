import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'; 
import RegisterPage from './pages/register/register.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import LoginPage from './pages/login/login.tsx';

const router = createBrowserRouter([
  {
    path: '/', 
    element: <App />
  }, 
  {
    path: '/register', 
    element: <RegisterPage />
  }, 
  {
    path: '/login', 
    element: <LoginPage />
  }
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
