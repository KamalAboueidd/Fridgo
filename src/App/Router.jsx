import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import ScrollToTop from '../components/ScrollToTop';

import LandingPage from '../Pages/Landing/LandingPage';
import DetectPage from '../Pages/Main/DetectPage';
import NutritionPage from '../Pages/Main/NutritionPage';
import NotFoundPage from '../Pages/NotFoundPage';

// Helper wrapper to enforce scroll reset
const RouteWrapper = ({ children }) => (
  <>
    <ScrollToTop />
    {children}
  </>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <RouteWrapper>
        <LandingPage />
      </RouteWrapper>
    ),
  },
  {
    path: '/login',
    element: <Navigate to="/detect" replace />,
  },
  {
    path: '/register',
    element: <Navigate to="/detect" replace />,
  },
  {
    path: '/forgot-password',
    element: <Navigate to="/detect" replace />,
  },
  {
    path: '/detect',
    element: (
      <RouteWrapper>
        <DetectPage />
      </RouteWrapper>
    ),
  },
  {
    path: '/nutrition',
    element: (
      <RouteWrapper>
        <NutritionPage />
      </RouteWrapper>
    ),
  },
  {
    path: '*',
    element: (
      <RouteWrapper>
        <NotFoundPage />
      </RouteWrapper>
    ),
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
