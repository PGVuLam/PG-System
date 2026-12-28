export interface NavItem {
  label: string;
  to: string;
  end?: boolean;
}

export const PUBLIC_NAV_ITEMS: NavItem[] = [
  { label: 'Trang chủ', to: '/', end: true },
  { label: 'Giới thiệu', to: '/about' },
  { label: 'Dự án', to: '/projects' },
  { label: 'Phòng Lab', to: '/lab' },
  { label: 'Blog', to: '/blog' },
  { label: 'Thư viện ảnh', to: '/gallery' },
  { label: 'Liên hệ', to: '/contact' },
];

export const WORKSPACE_NAV_ITEMS: NavItem[] = [
  { label: 'Tổng quan', to: '/workspace', end: true },
  { label: 'Dự án', to: '/workspace/projects' },
  { label: 'Kho tri thức', to: '/workspace/knowledge' },
  { label: 'Trợ lý AI', to: '/workspace/ai-assistant' },
  { label: 'Bảng điều khiển', to: '/workspace/dashboard' },
  { label: 'Cài đặt', to: '/workspace/settings' },
];

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: 'Quản lý nội dung', to: '/admin', end: true },
  { label: 'Quản lý dự án', to: '/admin/projects' },
  { label: 'Quản lý bài viết', to: '/admin/blog' },
  { label: 'Quản lý tri thức', to: '/admin/knowledge' },
  { label: 'Quản lý media', to: '/admin/media' },
  { label: 'Cài đặt trang', to: '/admin/settings' },
];
