import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ChatLayout } from './components/ChatLayout';
import { Login } from './pages/Login';
import { Messenger } from './pages/Messenger';

function RequireAuth({ children }: { children: JSX.Element | JSX.Element[] }) {
  const { isLoading, isAuthenticated } = useAuth();
  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function GuestOnly({ children }: { children: JSX.Element }) {
  const { isLoading, isAuthenticated } = useAuth();
  if (isLoading) return null;
  if (isAuthenticated) return <Navigate to="/messenger" replace />;
  return <>{children}</>;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ChatLayout>
          <Routes>
            <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
            <Route path="/messenger" element={<RequireAuth><Messenger /></RequireAuth>} />
            <Route path="/" element={<Navigate to="/messenger" replace />} />
          </Routes>
        </ChatLayout>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
