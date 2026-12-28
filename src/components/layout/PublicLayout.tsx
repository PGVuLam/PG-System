import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../app/providers/AuthProvider';
import { useData } from '../../app/providers/DataProvider';
import { APP_CONFIG } from '../../config/env';
import { PUBLIC_NAV_ITEMS } from '../../config/navigation';

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const { settings, mode } = useData();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--pg-bg-primary)] text-[var(--pg-text-primary)]">
      <header className="sticky top-0 z-40 border-b border-[var(--pg-border)] bg-[var(--pg-bg-primary)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-lg font-semibold tracking-tight text-[var(--pg-text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] rounded-sm"
          >
            {APP_CONFIG.name}
          </Link>

          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-6 lg:flex"
          >
            {PUBLIC_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] rounded-sm ${
                    isActive
                      ? 'text-[var(--pg-text-primary)] after:absolute after:inset-x-0 after:-bottom-[19px] after:h-[2px] after:bg-[var(--pg-accent-primary)]'
                      : 'text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={user ? '/workspace' : '/login'}
              className="hidden min-h-[38px] items-center rounded-md bg-[var(--pg-accent-primary)] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--pg-accent-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] sm:inline-flex"
            >
              {user ? 'Không gian' : 'Đăng nhập'}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--pg-border)] text-[var(--pg-text-primary)] hover:bg-[var(--pg-bg-elevated)] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Điều hướng di động"
            className="border-t border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)]'
                        : 'text-[var(--pg-text-secondary)] hover:bg-[var(--pg-bg-elevated)] hover:text-[var(--pg-text-primary)]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to={user ? '/workspace' : '/login'}
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-[var(--pg-accent-primary)] px-4 text-sm font-medium text-white"
              >
                {user ? 'Mở không gian làm việc' : 'Đăng nhập không gian làm việc'}
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--pg-border)] bg-[var(--pg-bg-secondary)]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <p className="font-display text-lg font-semibold text-[var(--pg-text-primary)]">
                {APP_CONFIG.name}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--pg-text-secondary)]">
                {APP_CONFIG.philosophy} Một hệ sinh thái công nghệ cá nhân dạng mô-đun phục vụ tài
                liệu hóa kỹ thuật, quản trị tri thức và hạ tầng AI riêng tư trong tương lai.
              </p>
              <p className="mt-4 text-xs text-[var(--pg-text-muted)]">
                {APP_CONFIG.releaseLabel} · Nguồn dữ liệu:{' '}
                {mode === 'supabase' ? 'Đã kết nối Supabase' : 'Chế độ minh họa'}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[var(--pg-text-primary)]">Khám phá</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--pg-text-secondary)]">
                {PUBLIC_NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-[var(--pg-text-primary)]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[var(--pg-text-primary)]">Môi trường</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--pg-text-secondary)]">
                <li>
                  <Link to="/workspace" className="hover:text-[var(--pg-text-primary)]">
                    Không gian riêng tư
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-[var(--pg-text-primary)]">
                    Quản trị hệ thống
                  </Link>
                </li>
                <li className="pt-2 text-xs text-[var(--pg-text-muted)]">
                  Chủ sở hữu: {settings?.ownerName ?? '[Tên chủ sở hữu — Có thể chỉnh sửa]'}
                </li>
                <li className="text-xs text-[var(--pg-text-muted)]">
                  Liên hệ: {settings?.emailPlaceholder ?? '[lien-he@vi-du-mau.invalid]'}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[var(--pg-border)] pt-6 text-xs text-[var(--pg-text-muted)] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} {APP_CONFIG.name}. Bảo lưu mọi quyền.</span>
            <span>Nền tảng Monolith Mô-đun · Hệ sinh thái AI cá nhân</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
