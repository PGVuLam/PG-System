import { isSupabaseConfigured } from '../../config/env';
import type { AuthUser } from '../../types/models';
import { getSupabaseClient } from '../supabase/client';

const DEMO_OWNER_USER: AuthUser = {
  id: 'demo-owner-session',
  email: 'owner@demo-mode.local',
  displayName: 'Chủ sở hữu (Minh họa)',
  role: 'owner',
  isDemoSession: true,
};

let inMemoryDemoUser: AuthUser | null = null;

export const authService = {
  isConfigured(): boolean {
    return isSupabaseConfigured();
  },

  async getSessionUser(): Promise<AuthUser | null> {
    const client = getSupabaseClient();
    if (!client) {
      return inMemoryDemoUser;
    }
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) {
      return null;
    }
    const { data: profile } = await client
      .from('profiles')
      .select('display_name, role')
      .eq('id', data.user.id)
      .maybeSingle();

    return {
      id: data.user.id,
      email: data.user.email ?? '',
      displayName: profile?.display_name ?? data.user.email ?? 'Chủ sở hữu',
      role: profile?.role === 'owner' ? 'owner' : 'visitor',
      isDemoSession: false,
    };
  },

  async signInWithPassword(email: string, password: string): Promise<AuthUser> {
    const client = getSupabaseClient();
    if (!client) {
      throw new Error(
        'Xác thực Supabase chưa được cấu hình trong môi trường này. Hãy nhấn "Vào phiên chủ sở hữu minh họa" bên dưới để xem trước không gian làm việc riêng tư, hoặc cấu hình VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY.',
      );
    }
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      throw new Error(error?.message ?? 'Đăng nhập thất bại. Vui lòng kiểm tra thông tin tài khoản.');
    }
    const user = await this.getSessionUser();
    if (!user) {
      throw new Error('Đã đăng nhập, nhưng không thể tải hồ sơ chủ sở hữu.');
    }
    return user;
  },

  async signInDemoOwner(): Promise<AuthUser> {
    if (isSupabaseConfigured()) {
      throw new Error('Phiên minh họa bị tắt khi Supabase Authentication đã được cấu hình.');
    }
    inMemoryDemoUser = { ...DEMO_OWNER_USER };
    return inMemoryDemoUser;
  },

  async signOut(): Promise<void> {
    inMemoryDemoUser = null;
    const client = getSupabaseClient();
    if (client) {
      await client.auth.signOut();
    }
  },
};
