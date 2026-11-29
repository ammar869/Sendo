import { Request, Response } from 'express';
import { getMeHandler, updateMeHandler, getPublicProfileHandler } from '../../modules/users/users.controller';
import * as service from '../../modules/users/users.service';
import { asyncHandler } from '../../core/utils/asyncHandler';

jest.mock('../../modules/users/users.service');
jest.mock('../../core/utils/asyncHandler');

const mockedService = service as jest.Mocked<typeof service>;
const mockedAsyncHandler = asyncHandler as unknown as jest.Mock;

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

    mockedAsyncHandler.mockImplementation((fn: Function) => fn);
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
      mockedService.getMe.mockResolvedValue(profile);

      await getMeHandler(mockReq as Request, mockRes as Response, mockNext);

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
      mockedService.updateMe.mockResolvedValue(updatedProfile);

      await updateMeHandler(mockReq as Request, mockRes as Response, mockNext);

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
      mockedService.getPublicProfile.mockResolvedValue(profile);

      await getPublicProfileHandler(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith(profile);
    });
  });
});