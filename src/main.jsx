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
import Services from './pages/Services';
import Consultation from './pages/Consultation';
import Book from './pages/Book';
import BookSession from './pages/BookSession';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Employers from './pages/Employers';
import Academy from './pages/Academy';
import AcademyApply from './pages/AcademyApply';
import InterviewAI from './pages/InterviewAI';
import Exams from './pages/Exams';
import { Article, Articles } from './pages/Articles';
import { Refund, Terms } from './pages/Legal';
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
              <Route path="services" element={<Services />} />
              <Route path="counselling" element={<Consultation />} />
              <Route path="book" element={<Book />} />
              <Route path="book/:slug" element={<BookSession />} />
              <Route path="jobs" element={<Jobs />} />
              <Route path="jobs/:id" element={<JobDetail />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="be-an-employer" element={<Employers />} />
              <Route path="academy" element={<Academy />} />
              <Route path="courses" element={<AcademyApply />} />
              <Route path="interview-ai" element={<InterviewAI />} />
              <Route path="exams" element={<Exams />} />
              <Route path="articles" element={<Articles />} />
              <Route path="articles/:slug" element={<Article />} />
              <Route path="terms" element={<Terms />} />
              <Route path="refund" element={<Refund />} />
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
