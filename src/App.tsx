import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login/Login';
import { Escritorio } from './pages/Escritorio/Escritorio';
import { ClienteDetail } from './pages/Escritorio/ClienteDetail';
import { DashboardEditorPage } from './pages/Escritorio/DashboardEditorPage';
import { SettingsPage } from './pages/Escritorio/SettingsPage';
import { ClienteView } from './pages/Cliente/ClienteView';
import { isAuthenticated, getCurrentUser } from './utils/auth';
import './styles/index.css';

const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const EscritorioRoute = ({ children }: { children: React.ReactElement }) => {
  const user = getCurrentUser();
  if (!user || user.role !== 'escritorio') {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route
          path="/escritorio"
          element={
            <EscritorioRoute>
              <ProtectedRoute>
                <Escritorio />
              </ProtectedRoute>
            </EscritorioRoute>
          }
        />
        
        <Route
          path="/escritorio/cliente/:clienteId"
          element={
            <EscritorioRoute>
              <ProtectedRoute>
                <ClienteDetail />
              </ProtectedRoute>
            </EscritorioRoute>
          }
        />
        
        <Route
          path="/escritorio/cliente/:clienteId/editor"
          element={
            <EscritorioRoute>
              <ProtectedRoute>
                <DashboardEditorPage />
              </ProtectedRoute>
            </EscritorioRoute>
          }
        />
        
        <Route
          path="/escritorio/settings"
          element={
            <EscritorioRoute>
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            </EscritorioRoute>
          }
        />
        
        <Route
          path="/cliente/:clienteId"
          element={<ClienteView />}
        />
        
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

