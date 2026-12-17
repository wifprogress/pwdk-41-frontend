import { createRoot } from "react-dom/client";
import "./index.css";
import RegisterPage from "./pages/register/register.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./App.tsx";
import LoginPage from "./pages/login/login.tsx";

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/login", element: <LoginPage /> },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
