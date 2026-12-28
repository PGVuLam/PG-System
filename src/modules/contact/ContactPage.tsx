import { useState, type FormEvent } from 'react';
import { useData } from '../../app/providers/DataProvider';
import { useToast } from '../../app/providers/ToastProvider';
import { ModeNotice } from '../../components/shared/ModeNotice';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input, Textarea } from '../../components/ui/FormControls';
import { SectionHeader } from '../../components/ui/States';
import { databaseService } from '../../services/database/databaseService';
import { validateContactForm } from '../../utils/validation';

export function ContactPage() {
  const { settings } = useData();
  const { notify } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [resultNote, setResultNote] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({ name, email, subject, message });
    setErrors(validation.errors);
    if (!validation.valid) {
      return;
    }

    setSubmitting(true);
    try {
      const result = await databaseService.submitContactMessage({
        name,
        email,
        subject,
        message,
      });
      setResultNote(result.note);
      notify(result.note, 'info');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-20">
      <SectionHeader
        kicker="Giao tiếp"
        title="Liên hệ"
        description="Các thông tin liên hệ bên dưới là mẫu có thể chỉnh sửa. Biểu mẫu kiểm tra hợp lệ ở phía trình duyệt và báo rõ khi backend gửi thư chưa được kết nối."
      />

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <Card className="space-y-6 p-6 md:col-span-5">
          <div>
            <h2 className="text-sm font-semibold text-[var(--pg-text-primary)]">Chủ sở hữu</h2>
            <p className="mt-1 text-sm text-[var(--pg-text-secondary)]">
              {settings?.ownerName ?? '[Tên chủ sở hữu — Có thể chỉnh sửa]'}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[var(--pg-text-primary)]">Email</h2>
            <p className="mt-1 font-mono text-xs text-[var(--pg-text-secondary)]">
              {settings?.emailPlaceholder ?? '[lien-he@vi-du-mau.invalid]'}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[var(--pg-text-primary)]">Địa điểm</h2>
            <p className="mt-1 text-sm text-[var(--pg-text-secondary)]">
              {settings?.locationPlaceholder ?? '[Địa điểm — Có thể chỉnh sửa]'}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[var(--pg-text-primary)]">Liên kết xã hội</h2>
            <div className="mt-2 space-y-1.5 text-sm text-[var(--pg-text-secondary)]">
              <p>GitHub: {settings?.githubUrl ? settings.githubUrl : '[Chưa cấu hình]'}</p>
              <p>LinkedIn: {settings?.linkedinUrl ? settings.linkedinUrl : '[Chưa cấu hình]'}</p>
              <p>X: {settings?.xUrl ? settings.xUrl : '[Chưa cấu hình]'}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 md:col-span-7">
          <h2 className="text-lg font-semibold text-[var(--pg-text-primary)]">Gửi lời nhắn</h2>
          <p className="mt-1 text-sm text-[var(--pg-text-secondary)]">
            Cấu hình Supabase Edge Function hoặc API email để chuyển tiếp thư trong môi trường thực
            tế.
          </p>

          {resultNote && (
            <div className="mt-5">
              <ModeNotice compact title="Thông báo gửi thư" description={resultNote} />
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="contact-name"
                label="Họ tên"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
                placeholder="Tên của bạn"
              />
              <Input
                id="contact-email"
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                placeholder="ban@vi-du.com"
              />
            </div>
            <Input
              id="contact-subject"
              label="Chủ đề"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              error={errors.subject}
              placeholder="Nội dung trao đổi"
            />
            <Textarea
              id="contact-message"
              label="Tin nhắn"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              error={errors.message}
              placeholder="Nhập nội dung tin nhắn của bạn..."
            />
            <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
              {submitting ? 'Đang kiểm tra...' : 'Gửi tin nhắn'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
