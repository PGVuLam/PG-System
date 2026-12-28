import { isSupabaseConfigured } from '../../config/env';
import { DemoDatabaseAdapter } from './demoAdapter';
import { SupabaseDatabaseAdapter } from './supabaseAdapter';
import type { DatabaseAdapter } from './types';

export const databaseService: DatabaseAdapter = isSupabaseConfigured()
  ? new SupabaseDatabaseAdapter()
  : new DemoDatabaseAdapter();

export const dataSourceMode: 'demo' | 'supabase' = databaseService.mode;
