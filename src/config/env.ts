export const SITE_ASSETS = {
  heroEcosystem: '/src/assets/images/hero_ecosystem_1798370428679.jpg',
  projectRobotics: '/src/assets/images/project_robotics_1798370427951.jpg',
  projectEmbedded: '/src/assets/images/project_embedded_1798370429773.jpg',
  projectAiInfra: '/src/assets/images/project_ai_infra_1798370429414.jpg',
  projectElectronics: '/src/assets/images/project_electronics_1798370431645.jpg',
  gallerySoftwareArch: '/src/assets/images/gallery_software_arch_1798370429763.jpg',
} as const;

function normalizeSupabaseUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  return trimmed
    .replace(/\/+$/, '')
    .replace(/\/rest\/v1$/i, '')
    .replace(/\/auth\/v1$/i, '')
    .replace(/\/storage\/v1$/i, '');
}

export const APP_CONFIG = {
  name: 'PG System',
  subtitle: 'Hệ sinh thái AI cá nhân',
  releaseLabel: 'Bản phát hành nền tảng v1.0',
  philosophy: 'Một hệ sinh thái. Nhiều năng lực.',
  supabaseUrl: normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL ?? ''),
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
  storageBucket: import.meta.env.VITE_SUPABASE_STORAGE_BUCKET ?? 'pg-system-media',
  aiApiEndpoint: import.meta.env.VITE_AI_API_ENDPOINT ?? '',
  monitoringApiEndpoint: import.meta.env.VITE_MONITORING_API_ENDPOINT ?? '',
} as const;

export const isSupabaseConfigured = (): boolean =>
  Boolean(APP_CONFIG.supabaseUrl.trim() && APP_CONFIG.supabaseAnonKey.trim());

export const isAiConfigured = (): boolean => Boolean(APP_CONFIG.aiApiEndpoint.trim());

export const isMonitoringConfigured = (): boolean =>
  Boolean(APP_CONFIG.monitoringApiEndpoint.trim());
