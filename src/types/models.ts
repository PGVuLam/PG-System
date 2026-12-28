export type Visibility = 'public' | 'private';

export type ProjectCategory =
  | 'Robotics'
  | 'Electronics'
  | 'Embedded Systems'
  | 'Software Engineering'
  | 'Artificial Intelligence'
  | 'Research';

export type ProjectStatus = 'Active' | 'Prototype' | 'Research' | 'Completed' | 'Archived';

export type LabSection =
  | 'Electronics Lab'
  | 'Robotics Lab'
  | 'Software Lab'
  | 'AI Lab'
  | 'Hardware Lab'
  | 'Research Lab';

export type PublicationStatus = 'Draft' | 'Published';

export type UserRole = 'owner' | 'visitor';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  isDemoSession: boolean;
}

export interface ProjectMedia {
  id: string;
  projectId: string;
  url: string;
  caption: string;
  alt: string;
  sortOrder: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  status: ProjectStatus;
  thumbnail: string;
  gallery: ProjectMedia[];
  content: string;
  repositoryUrl: string;
  visibility: Visibility;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LabEntry {
  id: string;
  title: string;
  slug: string;
  section: LabSection;
  entryType: 'Experiment' | 'Research Note' | 'Technical Article';
  summary: string;
  content: string;
  relatedProjectSlug?: string;
  visibility: Visibility;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  status: PublicationStatus;
  visibility: Visibility;
  readTimeMinutes: number;
  createdAt: string;
  updatedAt: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  itemType: 'Note' | 'Document' | 'Reference' | 'Specification';
  category: string;
  tags: string[];
  content: string;
  visibility: Visibility;
  createdAt: string;
  updatedAt: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  category: 'Projects' | 'Research' | 'Hardware' | 'Interface';
  url: string;
  alt: string;
  caption: string;
  relatedSlug?: string;
  visibility: Visibility;
  fileSizeKb: number;
  createdAt: string;
}

export interface ProfileTimelineItem {
  id: string;
  period: string;
  title: string;
  description: string;
  isPlaceholder: boolean;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface SiteSettings {
  id: string;
  ownerName: string;
  ownerTitle: string;
  locationPlaceholder: string;
  bio: string;
  educationPlaceholder: string;
  emailPlaceholder: string;
  githubUrl: string;
  linkedinUrl: string;
  xUrl: string;
  heroHeading: string;
  heroSubheading: string;
  technicalInterests: string[];
  futureGoals: string[];
  skillGroups: SkillGroup[];
  timeline: ProfileTimelineItem[];
  updatedAt: string;
}

export interface ActivityItem {
  id: string;
  category: string;
  title: string;
  date: string;
  href: string;
}

export interface ContactMessageInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  model?: string;
  error?: boolean;
}

export interface SystemTelemetrySnapshot {
  isDemonstrationData: true;
  capturedAt: string;
  cpuPercent: number;
  gpuPercent: number;
  ramUsedGb: number;
  ramTotalGb: number;
  storageUsedTb: number;
  storageTotalTb: number;
  networkDownMbps: number;
  networkUpMbps: number;
  serverStatus: 'Chế độ chờ (Minh họa)' | 'Đang hoạt động (Minh họa)';
  aiServiceStatus: 'Chưa cấu hình';
  history: Array<{
    time: string;
    cpu: number;
    gpu: number;
    ram: number;
    network: number;
  }>;
}
