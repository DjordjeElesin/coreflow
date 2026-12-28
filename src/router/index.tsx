import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import { ErrorBoundary } from "@/pages/ErrorBoundary";
import { Dashboard } from "@/pages/Dashboard";
import { Login } from "@/pages/Login";
import { ProtectedRoute } from "@/router/ProtectedRoute";
import { PublicRoute } from "./PublicRoute";
import { MainLayout } from "@/layouts/MainLayout";
import { Employees } from "@/pages/Employees";
import { EmployeeDetails } from "@/pages/EmployeeDetails";
import { Inventory } from "@/pages/Products";
import { ProductDetails } from "@/pages/ProductDetails";
import { ROLES } from "@/constants";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        path: "login",
        element: (
          <PublicRoute>
            <Login />
          </PublicRoute>
        ),
      },
      { index: true, element: <Navigate to="/dashboard" replace /> },
      {
        element: (
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: "dashboard",
            element: <Dashboard />,
          },
          {
            path: "employees",
            element: (
              <ProtectedRoute roles={[ROLES.ADMIN]}>
                <Employees />
              </ProtectedRoute>
            ),
          },
          {
            path: "employees/:id",
            element: (
              <ProtectedRoute roles={[ROLES.ADMIN]}>
                <EmployeeDetails />
              </ProtectedRoute>
            ),
          },
          {
            path: "products",
            element: <Inventory />,
          },
          {
            path: "products/:id",
            element: <ProductDetails />,
          },
          {
            path: "orders",
            element: <div>Orders</div>,
          },
          {
            path: "orders/:id",
            element: <div>Order Details</div>,
          },
          {
            path: "customers",
            element: <div>Customers</div>,
          },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
