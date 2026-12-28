import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Bot,
  FolderKanban,
  Gauge,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Shield,
  X,
} from 'lucide-react';
import { useAuth } from '../../app/providers/AuthProvider';
import { useData } from '../../app/providers/DataProvider';
import { APP_CONFIG } from '../../config/env';
import { WORKSPACE_NAV_ITEMS } from '../../config/navigation';

const NAV_ICONS: Record<string, typeof LayoutDashboard> = {
  'Tổng quan': LayoutDashboard,
  'Dự án': FolderKanban,
  'Kho tri thức': BookOpen,
  'Trợ lý AI': Bot,
  'Bảng điều khiển': Gauge,
  'Cài đặt': Settings,
};

export function WorkspaceLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { mode } = useData();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-[var(--pg-bg-primary)] text-[var(--pg-text-primary)]">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] lg:flex">
        <div className="flex h-16 items-center border-b border-[var(--pg-border)] px-6">
          <Link
            to="/workspace"
            className="font-display text-lg font-semibold text-[var(--pg-text-primary)] whitespace-nowrap"
          >
            {APP_CONFIG.name}
          </Link>
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div className="space-y-6">
            <div>
              <p className="mb-2 px-3 text-xs font-medium text-[var(--pg-text-muted)]">
                Không gian riêng tư
              </p>
              <nav aria-label="Điều hướng không gian làm việc" className="space-y-1">
                {WORKSPACE_NAV_ITEMS.map((item) => {
                  const Icon = NAV_ICONS[item.label] ?? LayoutDashboard;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex min-h-[40px] items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)]'
                            : 'text-[var(--pg-text-secondary)] hover:bg-[var(--pg-bg-elevated)]/60 hover:text-[var(--pg-text-primary)]'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-[var(--pg-border)] pt-4">
              <nav aria-label="Liên kết phụ" className="space-y-1">
                <Link
                  to="/admin"
                  className="flex min-h-[40px] items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--pg-text-secondary)] hover:bg-[var(--pg-bg-elevated)]/60 hover:text-[var(--pg-text-primary)]"
                >
                  <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Bảng quản trị</span>
                </Link>
                <Link
                  to="/"
                  className="flex min-h-[40px] items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--pg-text-secondary)] hover:bg-[var(--pg-bg-elevated)]/60 hover:text-[var(--pg-text-primary)]"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Trang công khai</span>
                </Link>
              </nav>
            </div>
          </div>

          <div className="border-t border-[var(--pg-border)] pt-4">
            <div className="px-3 pb-3">
              <p className="truncate text-sm font-medium text-[var(--pg-text-primary)]">
                {user?.displayName ?? 'Chủ sở hữu'}
              </p>
              <p className="truncate text-xs text-[var(--pg-text-muted)]">
                {mode === 'supabase' ? 'Supabase Auth' : 'Phiên minh họa'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-[40px] w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--pg-text-secondary)] hover:bg-[var(--pg-bg-elevated)] hover:text-[var(--pg-text-primary)]"
            >
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu không gian làm việc"
        >
          <div className="fixed inset-0 bg-black/70" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-[var(--pg-border)] bg-[var(--pg-bg-secondary)]">
            <div className="flex h-16 items-center justify-between border-b border-[var(--pg-border)] px-5">
              <span className="font-display text-lg font-semibold">{APP_CONFIG.name}</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Đóng menu không gian làm việc"
                className="flex h-10 w-10 items-center justify-center rounded-md text-[var(--pg-text-secondary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-4">
              {WORKSPACE_NAV_ITEMS.map((item) => {
                const Icon = NAV_ICONS[item.label] ?? LayoutDashboard;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center gap-3 rounded-md px-3 text-sm font-medium ${
                        isActive
                          ? 'bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)]'
                          : 'text-[var(--pg-text-secondary)]'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              <div className="my-3 border-t border-[var(--pg-border)]" />
              <Link
                to="/admin"
                onClick={() => setSidebarOpen(false)}
                className="flex min-h-[44px] items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--pg-text-secondary)]"
              >
                <Shield className="h-4 w-4 shrink-0" />
                <span>Bảng quản trị</span>
              </Link>
              <Link
                to="/"
                onClick={() => setSidebarOpen(false)}
                className="flex min-h-[44px] items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--pg-text-secondary)]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>Trang công khai</span>
              </Link>
            </nav>
            <div className="border-t border-[var(--pg-border)] p-4">
              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-[44px] w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--pg-text-secondary)]"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span>Đăng xuất</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[var(--pg-border)] bg-[var(--pg-bg-primary)]/95 px-5 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Mở menu không gian làm việc"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--pg-border)] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-[var(--pg-text-secondary)] whitespace-nowrap">
              Không gian · {mode === 'supabase' ? 'Supabase' : 'Chế độ minh họa'}
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/admin"
              className="text-sm font-medium text-[var(--pg-text-secondary)] whitespace-nowrap hover:text-[var(--pg-text-primary)]"
            >
              Quản trị
            </Link>
            <Link
              to="/"
              className="rounded-md border border-[var(--pg-border)] px-3 py-1.5 text-xs font-medium text-[var(--pg-text-primary)] whitespace-nowrap hover:bg-[var(--pg-bg-elevated)]"
            >
              Xem trang
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
