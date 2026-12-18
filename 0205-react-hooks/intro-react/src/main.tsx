import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import RegisterPage from "./pages/register/index.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import LoginPage from "./pages/login/index.tsx";
import TodosPage from "./pages/todos/index.tsx";
import StatePage from "./pages/state/index.tsx";
import RefPage from "./pages/ref/index.tsx";
import EffectPage from "./pages/side-effect/effect.tsx";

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
    path: "/todos",
    element: <TodosPage />,
  },
  {
    path: "/state",
    element: <StatePage />,
  },
  {
    path: "/ref",
    element: <RefPage />,
  },

  {
    path: "/effect",
    element: <EffectPage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
