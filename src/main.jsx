import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './index.css';
import { ClientsProvider } from './context/ClientsContext';
import { ToastProvider } from './context/ToastContext';
import Layout, { ScrollManager } from './components/Layout';
import WorkspaceLayout from './components/WorkspaceLayout';
import OverlayScrollbar from './components/OverlayScrollbar';
import Home from './pages/Home';
import Accelerator from './pages/Accelerator';
import MoreServices from './pages/MoreServices';
import ClientPortal from './pages/ClientPortal';
import AdminCMS from './pages/AdminCMS';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <ClientsProvider>
          <ScrollManager />
          <OverlayScrollbar />
          <Routes>
            {/* Public site */}
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="accelerator" element={<Accelerator />} />
              <Route path="services" element={<MoreServices />} />
            </Route>
            {/* Internal workspace */}
            <Route element={<WorkspaceLayout />}>
              <Route path="portal" element={<ClientPortal />} />
              <Route path="cms" element={<AdminCMS />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ClientsProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
);
