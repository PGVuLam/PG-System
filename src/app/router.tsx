import { createBrowserRouter, Link } from 'react-router-dom';
import { AdminLayout } from '../components/layout/AdminLayout';
import { PublicLayout } from '../components/layout/PublicLayout';
import { WorkspaceLayout } from '../components/layout/WorkspaceLayout';
import { ProtectedRoute } from '../components/shared/ProtectedRoute';
import { AboutPage } from '../modules/about/AboutPage';
import { AdminBlogPage } from '../modules/admin/AdminBlogPage';
import { AdminKnowledgePage } from '../modules/admin/AdminKnowledgePage';
import { AdminMediaPage } from '../modules/admin/AdminMediaPage';
import { AdminOverviewPage } from '../modules/admin/AdminOverviewPage';
import { AdminProjectsPage } from '../modules/admin/AdminProjectsPage';
import { AdminSettingsPage } from '../modules/admin/AdminSettingsPage';
import { AiAssistantPage } from '../modules/ai-assistant/AiAssistantPage';
import { LoginPage } from '../modules/auth/LoginPage';
import { BlogDetailPage } from '../modules/blog/BlogDetailPage';
import { BlogPage } from '../modules/blog/BlogPage';
import { ContactPage } from '../modules/contact/ContactPage';
import { SystemDashboardPage } from '../modules/dashboard/SystemDashboardPage';
import { WorkspaceOverviewPage } from '../modules/dashboard/WorkspaceOverviewPage';
import { WorkspaceProjectsPage } from '../modules/dashboard/WorkspaceProjectsPage';
import { WorkspaceSettingsPage } from '../modules/dashboard/WorkspaceSettingsPage';
import { GalleryPage } from '../modules/gallery/GalleryPage';
import { HomePage } from '../modules/home/HomePage';
import { KnowledgeBasePage } from '../modules/knowledge/KnowledgeBasePage';
import { LabPage } from '../modules/lab/LabPage';
import { ProjectDetailPage } from '../modules/projects/ProjectDetailPage';
import { ProjectsPage } from '../modules/projects/ProjectsPage';

function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono-tabular text-xs text-[var(--pg-accent-cyan)]">404</p>
      <h1 className="mt-2 text-3xl font-semibold text-[var(--pg-text-primary)]">
        Không tìm thấy trang
      </h1>
      <p className="mt-2 text-sm text-[var(--pg-text-secondary)]">
        Đường dẫn bạn yêu cầu không tồn tại trong PG System.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-[40px] items-center rounded-md bg-[var(--pg-accent-primary)] px-4 py-2 text-sm font-medium text-white"
      >
        Về trang chủ
      </Link>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/:slug', element: <ProjectDetailPage /> },
      { path: 'lab', element: <LabPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'blog/:slug', element: <BlogDetailPage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    path: '/workspace',
    element: (
      <ProtectedRoute requireOwner>
        <WorkspaceLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <WorkspaceOverviewPage /> },
      { path: 'projects', element: <WorkspaceProjectsPage /> },
      { path: 'knowledge', element: <KnowledgeBasePage /> },
      { path: 'ai-assistant', element: <AiAssistantPage /> },
      { path: 'dashboard', element: <SystemDashboardPage /> },
      { path: 'settings', element: <WorkspaceSettingsPage /> },
    ],
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute requireOwner>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AdminOverviewPage /> },
      { path: 'projects', element: <AdminProjectsPage /> },
      { path: 'blog', element: <AdminBlogPage /> },
      { path: 'knowledge', element: <AdminKnowledgePage /> },
      { path: 'media', element: <AdminMediaPage /> },
      { path: 'settings', element: <AdminSettingsPage /> },
    ],
  },
]);
