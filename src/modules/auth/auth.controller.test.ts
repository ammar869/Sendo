import { Request, Response } from 'express';
import { signupHandler, loginHandler, logoutHandler, meHandler } from '../../modules/auth/auth.controller';
import * as service from '../../modules/auth/auth.service';
import { asyncHandler } from '../../core/utils/asyncHandler';

jest.mock('../../modules/auth/auth.service');
jest.mock('../../core/utils/asyncHandler');

const mockedService = service as jest.Mocked<typeof service>;
const mockedAsyncHandler = asyncHandler as unknown as jest.Mock;

describe('Auth Controller', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    mockReq = {
      body: {},
      headers: {},
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    };
    mockNext = jest.fn();

    mockedAsyncHandler.mockImplementation((fn: Function) => fn);
  });

  describe('signupHandler', () => {
    it('should return 201 with user data', async () => {
      mockReq.body = { email: 'test@example.com', password: 'password123' };
      mockedService.signup.mockResolvedValue({
        user: { id: 'user-1', email: 'test@example.com' },
        accessToken: 'access-123',
        refreshToken: 'refresh-123',
      });

      await signupHandler(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith({
        user: { id: 'user-1', email: 'test@example.com' },
        accessToken: 'access-123',
        refreshToken: 'refresh-123',
      });
    });

    it('should call next with error on service failure', async () => {
      mockReq.body = { email: 'test@example.com', password: 'password123' };
      const error = new Error('Signup failed');
      mockedService.signup.mockRejectedValue(error);

      await signupHandler(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });

  describe('loginHandler', () => {
    it('should return 200 with user data', async () => {
      mockReq.body = { email: 'test@example.com', password: 'password123' };
      mockedService.login.mockResolvedValue({
        user: { id: 'user-1', email: 'test@example.com' },
        accessToken: 'access-123',
        refreshToken: 'refresh-123',
      });

      await loginHandler(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        user: { id: 'user-1', email: 'test@example.com' },
        accessToken: 'access-123',
        refreshToken: 'refresh-123',
      });
    });
  });

  describe('logoutHandler', () => {
    it('should return 204 on success', async () => {
      mockReq.headers = { authorization: 'Bearer access-token' };
      mockedService.logout.mockResolvedValue(undefined);

      await logoutHandler(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(204);
      expect(mockRes.send).toHaveBeenCalled();
    });
  });

  describe('meHandler', () => {
    it('should return 200 with user data', async () => {
      mockReq.headers = { authorization: 'Bearer access-token' };
      mockedService.me.mockResolvedValue({ id: 'user-1', email: 'test@example.com' });

      await meHandler(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({ id: 'user-1', email: 'test@example.com' });
    });
  });
});