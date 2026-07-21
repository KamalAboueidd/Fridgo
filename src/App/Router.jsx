import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ScrollToTop from '../components/ScrollToTop';

const LandingPage = lazy(() => import('../Pages/Landing/LandingPage'));
const LoginPage = lazy(() => import('../Pages/Auth/LoginPage'));
const RegisterPage = lazy(() => import('../Pages/Auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('../Pages/Auth/ForgotPasswordPage'));
const DetectPage = lazy(() => import('../Pages/Main/DetectPage'));

const PageLoader = () => (
  <div className="min-h-screen bg-[#0B0F17] flex items-center justify-center">
    <div className="relative w-14 h-14">
      {/* Background track circle */}
      <div className="absolute inset-0 rounded-full border-4 border-accent/10"></div>
      {/* Glowing animated spinner */}
      <div className="absolute inset-0 rounded-full border-4 border-t-accent border-r-accent animate-spin shadow-[0_0_15px_rgba(0,242,254,0.3)]"></div>
    </div>
  </div>
);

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
      <Suspense fallback={<PageLoader />}>
        <RouteWrapper>
          <LandingPage />
        </RouteWrapper>
      </Suspense>
    ),
  },
  {
    path: '/login',
    element: (
      <Suspense fallback={<PageLoader />}>
        <RouteWrapper>
          <LoginPage />
        </RouteWrapper>
      </Suspense>
    ),
  },
  {
    path: '/register',
    element: (
      <Suspense fallback={<PageLoader />}>
        <RouteWrapper>
          <RegisterPage />
        </RouteWrapper>
      </Suspense>
    ),
  },
  {
    path: '/forgot-password',
    element: (
      <Suspense fallback={<PageLoader />}>
        <RouteWrapper>
          <ForgotPasswordPage />
        </RouteWrapper>
      </Suspense>
    ),
  },
  {
    path: '/detect',
    element: (
      <Suspense fallback={<PageLoader />}>
        <RouteWrapper>
          <DetectPage />
        </RouteWrapper>
      </Suspense>
    ),
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
