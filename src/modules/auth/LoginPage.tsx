import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { useAuth } from '../../app/providers/AuthProvider';
import { useToast } from '../../app/providers/ToastProvider';
import { ModeNotice } from '../../components/shared/ModeNotice';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/FormControls';
import { APP_CONFIG } from '../../config/env';
import { validateLoginForm } from '../../utils/validation';

export function LoginPage() {
  const { user, supabaseConfigured, signIn, signInDemoOwner } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const target = (location.state as { from?: string } | null)?.from ?? '/workspace';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to={target} replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const validation = validateLoginForm(email, password);
    setErrors(validation.errors);
    if (!validation.valid) return;

    setSubmitting(true);
    try {
      await signIn(email, password);
      notify('Đăng nhập thành công.', 'success');
      navigate(target, { replace: true });
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Xác thực thất bại.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoAccess = async () => {
    setAuthError(null);
    setSubmitting(true);
    try {
      await signInDemoOwner();
      notify('Đã vào phiên chủ sở hữu minh họa tạm thời (chỉ lưu trong bộ nhớ).', 'info');
      navigate(target, { replace: true });
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Không thể bắt đầu phiên minh họa.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-lg flex-col justify-center px-5 py-16">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Quay lại {APP_CONFIG.name}
      </Link>

      <Card className="p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-[var(--pg-accent-cyan)]">
          <Shield className="h-5 w-5" aria-hidden="true" />
          <span className="text-xs font-medium">Truy cập được bảo vệ</span>
        </div>
        <h1 className="mt-3 text-balance text-2xl font-semibold text-[var(--pg-text-primary)]">
          Đăng nhập không gian làm việc
        </h1>
        <p className="mt-2 text-sm text-[var(--pg-text-secondary)]">
          Xác thực với tư cách chủ sở hữu {APP_CONFIG.name} để truy cập không gian riêng tư, kho
          tri thức và bảng quản trị.
        </p>

        <div className="mt-5">
          <ModeNotice
            compact
            title={supabaseConfigured ? 'Supabase Auth đang hoạt động' : 'Chế độ minh họa đang bật'}
            description={
              supabaseConfigured
                ? 'Đăng nhập bằng tài khoản chủ sở hữu Supabase của bạn.'
                : 'Chưa cấu hình thông tin Supabase. Đăng nhập thực tế tạm tắt; hãy dùng nút Chủ sở hữu minh họa bên dưới để xem trước các trang riêng tư trong bộ nhớ.'
            }
          />
        </div>

        {authError && (
          <div
            role="alert"
            className="mt-4 rounded-md border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
          >
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <Input
            id="login-email"
            label="Địa chỉ email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            placeholder="owner@domain.com"
          />
          <Input
            id="login-password"
            label="Mật khẩu"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            placeholder="••••••••"
          />
          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </Button>
        </form>

        {!supabaseConfigured && (
          <div className="mt-6 border-t border-[var(--pg-border)] pt-5">
            <p className="mb-3 text-xs text-[var(--pg-text-muted)]">
              Xem trước các mô-đun riêng tư mà không lưu dữ liệu vào localStorage:
            </p>
            <Button
              type="button"
              variant="secondary"
              disabled={submitting}
              onClick={handleDemoAccess}
              className="w-full"
            >
              Vào phiên chủ sở hữu minh họa
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
