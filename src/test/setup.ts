import { jest } from '@jest/globals';

jest.setTimeout(10000);

const mockQueryBuilder = {
  select: jest.fn().mockReturnThis(),
  insert: jest.fn().mockReturnThis(),
  update: jest.fn().mockReturnThis(),
  delete: jest.fn().mockReturnThis(),
  eq: jest.fn().mockReturnThis(),
  single: jest.fn(),
  order: jest.fn().mockReturnThis(),
  limit: jest.fn().mockReturnThis(),
  lt: jest.fn().mockReturnThis(),
  gt: jest.fn().mockReturnThis(),
  is: jest.fn().mockReturnThis(),
  in: jest.fn().mockReturnThis(),
};

const mockSupabase = {
  auth: {
    signUp: jest.fn(),
    signInWithPassword: jest.fn(),
    signOut: jest.fn(),
    getUser: jest.fn(),
    setSession: jest.fn(),
  },
  from: jest.fn(() => mockQueryBuilder),
};

jest.unstable_mockModule('../config/supabase', () => ({
  getSupabaseClient: () => mockSupabase,
  getSupabaseAdminClient: () => mockSupabase,
}));

export { mockSupabase };