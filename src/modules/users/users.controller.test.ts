import { Request, Response } from 'express';
import * as controller from '../../modules/users/users.controller';
import * as service from '../../modules/users/users.service';
import { asyncHandler } from '../../core/utils/asyncHandler';

jest.mock('../../modules/users/users.service');
jest.mock('../../core/utils/asyncHandler');

describe('Users Controller', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    mockReq = {
      body: {},
      params: {},
      user: { id: 'user-1' } as any,
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    };
    mockNext = jest.fn();

    (asyncHandler as unknown as jest.Mock).mockImplementation((fn: Function) => fn);
  });

  describe('getMeHandler', () => {
    it('should return 200 with profile', async () => {
      const profile = {
        id: 'user-1',
        email: 'test@example.com',
        full_name: 'Test User',
        avatar_url: null,
        bio: null,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      };
      jest.mocked(service.getMe).mockResolvedValue(profile);

      await controller.getMeHandler(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith(profile);
    });
  });

  describe('updateMeHandler', () => {
    it('should return 200 with updated profile', async () => {
      const updatedProfile = {
        id: 'user-1',
        email: 'test@example.com',
        full_name: 'Updated Name',
        avatar_url: null,
        bio: 'New bio',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      };
      mockReq.body = { full_name: 'Updated Name', bio: 'New bio' };
      jest.mocked(service.updateMe).mockResolvedValue(updatedProfile);

      await controller.updateMeHandler(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith(updatedProfile);
    });
  });

  describe('getPublicProfileHandler', () => {
    it('should return 200 with public profile', async () => {
      const profile = {
        id: 'user-2',
        email: 'other@example.com',
        full_name: 'Other User',
        avatar_url: 'https://example.com/avatar.jpg',
        bio: 'Hello',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      };
      mockReq.params = { id: 'user-2' };
      jest.mocked(service.getPublicProfile).mockResolvedValue(profile);

      await controller.getPublicProfileHandler(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith(profile);
    });
  });
});