import { getMe, updateMe, getPublicProfile } from '../../modules/users/users.service';
import { mockSupabase } from '../../test/setup';

describe('Users Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockProfile = {
    id: 'user-1',
    email: 'test@example.com',
    full_name: 'Test User',
    avatar_url: null,
    bio: null,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  };

  describe('getMe', () => {
    it('should return profile for user', async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: jest.fn().mockResolvedValue({ data: mockProfile, error: null }),
      });

      const result = await getMe('user-1');

      expect(result).toEqual(mockProfile);
    });

    it('should throw if profile not found', async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: jest.fn().mockResolvedValue({ data: null, error: { code: 'PGRST116' } }),
      });

      await expect(getMe('user-1')).rejects.toThrow('Profile not found');
    });
  });

  describe('updateMe', () => {
    it('should update profile successfully', async () => {
      const updatedProfile = { ...mockProfile, full_name: 'Updated Name' };

      mockSupabase.from
        .mockReturnValueOnce({
          select: jest.fn().mockReturnThis(),
          eq: jest.fn().mockReturnThis(),
          single: jest.fn().mockResolvedValue({ data: mockProfile, error: null }),
        })
        .mockReturnValueOnce({
          update: jest.fn().mockReturnThis(),
          eq: jest.fn().mockReturnThis(),
          select: jest.fn().mockReturnThis(),
          single: jest.fn().mockResolvedValue({ data: updatedProfile, error: null }),
        });

      const result = await updateMe('user-1', { full_name: 'Updated Name' });

      expect(result).toEqual(updatedProfile);
    });

    it('should throw if profile not found before update', async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: jest.fn().mockResolvedValue({ data: null, error: { code: 'PGRST116' } }),
      });

      await expect(updateMe('user-1', { full_name: 'Updated' })).rejects.toThrow(
        'Profile not found'
      );
    });
  });

  describe('getPublicProfile', () => {
    it('should return public profile', async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: jest.fn().mockResolvedValue({ data: mockProfile, error: null }),
      });

      const result = await getPublicProfile('user-1');

      expect(result).toEqual(mockProfile);
    });

    it('should throw if profile not found', async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: jest.fn().mockResolvedValue({ data: null, error: { code: 'PGRST116' } }),
      });

      await expect(getPublicProfile('user-1')).rejects.toThrow('Profile not found');
    });
  });
});