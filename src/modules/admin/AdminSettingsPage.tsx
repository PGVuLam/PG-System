import { useEffect, useState, type FormEvent } from 'react';
import { useData } from '../../app/providers/DataProvider';
import { useToast } from '../../app/providers/ToastProvider';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input, Textarea } from '../../components/ui/FormControls';
import { SectionHeader } from '../../components/ui/States';

export function AdminSettingsPage() {
  const { settings, updateSettings } = useData();
  const { notify } = useToast();

  const [ownerName, setOwnerName] = useState('');
  const [ownerTitle, setOwnerTitle] = useState('');
  const [locationPlaceholder, setLocationPlaceholder] = useState('');
  const [emailPlaceholder, setEmailPlaceholder] = useState('');
  const [bio, setBio] = useState('');
  const [educationPlaceholder, setEducationPlaceholder] = useState('');
  const [heroHeading, setHeroHeading] = useState('');
  const [heroSubheading, setHeroSubheading] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!settings) return;
    setOwnerName(settings.ownerName);
    setOwnerTitle(settings.ownerTitle);
    setLocationPlaceholder(settings.locationPlaceholder);
    setEmailPlaceholder(settings.emailPlaceholder);
    setBio(settings.bio);
    setEducationPlaceholder(settings.educationPlaceholder);
    setHeroHeading(settings.heroHeading);
    setHeroSubheading(settings.heroSubheading);
    setGithubUrl(settings.githubUrl);
    setLinkedinUrl(settings.linkedinUrl);
  }, [settings]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings({
        ownerName,
        ownerTitle,
        locationPlaceholder,
        emailPlaceholder,
        bio,
        educationPlaceholder,
        heroHeading,
        heroSubheading,
        githubUrl,
        linkedinUrl,
      });
      notify('Đã lưu cài đặt trang.', 'success');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Quản trị"
        title="Cài đặt trang"
        description="Thay thế các thông tin mẫu của hồ sơ, nội dung trang chủ và thông tin liên hệ. Thay đổi sẽ cập nhật đồng bộ ở Trang chủ, Giới thiệu, Liên hệ và Chân trang."
      />

      <Card className="p-6">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="set-owner"
              label="Tên chủ sở hữu"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
            />
            <Input
              id="set-title"
              label="Vai trò / Lĩnh vực"
              value={ownerTitle}
              onChange={(e) => setOwnerTitle(e.target.value)}
            />
            <Input
              id="set-location"
              label="Địa điểm"
              value={locationPlaceholder}
              onChange={(e) => setLocationPlaceholder(e.target.value)}
            />
            <Input
              id="set-email"
              label="Email liên hệ công khai"
              value={emailPlaceholder}
              onChange={(e) => setEmailPlaceholder(e.target.value)}
            />
          </div>

          <Input
            id="set-education"
            label="Học vấn"
            value={educationPlaceholder}
            onChange={(e) => setEducationPlaceholder(e.target.value)}
          />
          <Textarea
            id="set-bio"
            label="Giới thiệu bản thân"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />

          <div className="border-t border-[var(--pg-border)] pt-5 space-y-4">
            <h2 className="text-base font-semibold text-[var(--pg-text-primary)]">
              Nội dung trang chủ
            </h2>
            <Input
              id="set-hero-h"
              label="Tiêu đề chính (Hero)"
              value={heroHeading}
              onChange={(e) => setHeroHeading(e.target.value)}
            />
            <Textarea
              id="set-hero-sub"
              label="Mô tả ngắn (Hero)"
              value={heroSubheading}
              onChange={(e) => setHeroSubheading(e.target.value)}
              className="min-h-[84px]"
            />
          </div>

          <div className="border-t border-[var(--pg-border)] pt-5 grid gap-4 sm:grid-cols-2">
            <Input
              id="set-github"
              label="Liên kết GitHub"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/..."
            />
            <Input
              id="set-linkedin"
              label="Liên kết LinkedIn"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://linkedin.com/in/..."
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? 'Đang lưu...' : 'Lưu cài đặt'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
