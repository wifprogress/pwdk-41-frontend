import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import RegisterPage from "./pages/register/register.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import LoginPage from "./pages/login/login.tsx";
import StatePage from "./pages/state/state.tsx";
import RefPage from "./pages/ref/ref.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/state",
    element: <StatePage />,
  },
  {
    path: "/ref",
    element: <RefPage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
