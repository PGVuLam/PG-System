import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../../app/providers/AuthProvider';
import { Skeleton } from '../ui/States';

export function ProtectedRoute({
  children,
  requireOwner = true,
}: {
  children: ReactNode;
  requireOwner?: boolean;
}) {
  const { user, loading, isOwner } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-4xl flex-col gap-4 px-6 py-16">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (requireOwner && !isOwner) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold text-[var(--pg-text-primary)]">
          Yêu cầu quyền chủ sở hữu
        </h1>
        <p className="mt-3 text-sm text-[var(--pg-text-secondary)]">
          Phiên đăng nhập hiện tại không có quyền chủ sở hữu để truy cập khu vực quản trị này.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
