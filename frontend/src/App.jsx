// src/App.jsx
import { Suspense, lazy } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import { PostCardSkeleton } from './components/ui/Skeleton.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const Register = lazy(() => import('./pages/Register.jsx'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword.jsx'));
const ResetPassword = lazy(() => import('./pages/ResetPassword.jsx'));
const Profile = lazy(() => import('./pages/Profile.jsx'));
const PostDetail = lazy(() => import('./pages/PostDetail.jsx'));
const CreatePost = lazy(() => import('./pages/CreatePost.jsx'));
const EditPost = lazy(() => import('./pages/EditPost.jsx'));
const Search = lazy(() => import('./pages/Search.jsx'));
const Notifications = lazy(() => import('./pages/Notifications.jsx'));
const Bookmarks = lazy(() => import('./pages/Bookmarks.jsx'));
const Following = lazy(() => import('./pages/Following.jsx'));

const PageFallback = () => (
  <div className="min-h-screen bg-[var(--color-bg-primary)] flex items-center justify-center p-6">
    <div className="w-full max-w-2xl space-y-4">
      <PostCardSkeleton />
      <PostCardSkeleton />
    </div>
  </div>
);

const App = () => {
  return (
    <>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/search" element={<Search />} />

          {/* Protected routes */}
          <Route
            path="/create"
            element={
              <ProtectedRoute>
                <CreatePost />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <ProtectedRoute>
                <EditPost />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookmarks"
            element={
              <ProtectedRoute>
                <Bookmarks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/following"
            element={
              <ProtectedRoute>
                <Following />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-primary)] px-4">
                <div className="text-center">
                  <h1 className="text-6xl font-bold gradient-text mb-4">404</h1>
                  <p className="text-[var(--color-text-muted)] mb-6">Page not found</p>
                  <Link to="/" className="btn-primary">
                    Back to Home
                  </Link>
                </div>
              </div>
            }
          />
        </Routes>
      </Suspense>

      {/* Global toast notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--color-bg-elevated)',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#34d399', secondary: 'var(--color-bg-elevated)' },
          },
          error: {
            iconTheme: { primary: '#f87171', secondary: 'var(--color-bg-elevated)' },
          },
        }}
      />
    </>
  );
};

export default App;
