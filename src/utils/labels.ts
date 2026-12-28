import type {
  KnowledgeItem,
  LabEntry,
  LabSection,
  MediaAsset,
  ProjectCategory,
  ProjectStatus,
  PublicationStatus,
  UserRole,
  Visibility,
} from '../types/models';

export const VISIBILITY_LABELS: Record<Visibility, string> = {
  public: 'Công khai',
  private: 'Riêng tư',
};

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  Robotics: 'Robot học',
  Electronics: 'Điện tử',
  'Embedded Systems': 'Hệ thống nhúng',
  'Software Engineering': 'Kỹ thuật phần mềm',
  'Artificial Intelligence': 'Trí tuệ nhân tạo',
  Research: 'Nghiên cứu',
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  Active: 'Đang hoạt động',
  Prototype: 'Nguyên mẫu',
  Research: 'Nghiên cứu',
  Completed: 'Hoàn thành',
  Archived: 'Lưu trữ',
};

export const LAB_SECTION_LABELS: Record<LabSection, string> = {
  'Electronics Lab': 'Phòng Lab Điện tử',
  'Robotics Lab': 'Phòng Lab Robot',
  'Software Lab': 'Phòng Lab Phần mềm',
  'AI Lab': 'Phòng Lab AI',
  'Hardware Lab': 'Phòng Lab Phần cứng',
  'Research Lab': 'Phòng Lab Nghiên cứu',
};

export const LAB_ENTRY_TYPE_LABELS: Record<LabEntry['entryType'], string> = {
  Experiment: 'Thử nghiệm',
  'Research Note': 'Ghi chú nghiên cứu',
  'Technical Article': 'Bài viết kỹ thuật',
};

export const PUBLICATION_STATUS_LABELS: Record<PublicationStatus, string> = {
  Draft: 'Bản nháp',
  Published: 'Đã xuất bản',
};

export const KNOWLEDGE_TYPE_LABELS: Record<KnowledgeItem['itemType'], string> = {
  Note: 'Ghi chú',
  Document: 'Tài liệu',
  Reference: 'Tham khảo',
  Specification: 'Đặc tả',
};

export const MEDIA_CATEGORY_LABELS: Record<MediaAsset['category'], string> = {
  Projects: 'Dự án',
  Research: 'Nghiên cứu',
  Hardware: 'Phần cứng',
  Interface: 'Giao diện',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  owner: 'Chủ sở hữu',
  visitor: 'Khách truy cập',
};

export function labelVisibility(value: Visibility): string {
  return VISIBILITY_LABELS[value] ?? value;
}

export function labelProjectCategory(value: ProjectCategory | 'All'): string {
  return value === 'All' ? 'Tất cả' : (PROJECT_CATEGORY_LABELS[value] ?? value);
}

export function labelProjectStatus(value: ProjectStatus | 'All'): string {
  return value === 'All' ? 'Tất cả trạng thái' : (PROJECT_STATUS_LABELS[value] ?? value);
}

export function labelLabSection(value: LabSection | 'All'): string {
  return value === 'All' ? 'Tất cả' : (LAB_SECTION_LABELS[value] ?? value);
}

export function labelMediaCategory(value: MediaAsset['category'] | 'All'): string {
  return value === 'All' ? 'Tất cả' : (MEDIA_CATEGORY_LABELS[value] ?? value);
}
