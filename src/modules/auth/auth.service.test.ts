import { signup, login, logout, me } from '../../modules/auth/auth.service';
import { mockSupabase } from '../../test/setup';

describe('Auth Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('signup', () => {
    it('should create user and profile successfully', async () => {
      const mockUser = { id: 'user-1', email: 'test@example.com' };
      const mockSession = { access_token: 'access-123', refresh_token: 'refresh-123' };

      mockSupabase.auth.signUp.mockResolvedValue({
        data: { user: mockUser, session: mockSession },
        error: null,
      });

      mockSupabase.from.mockReturnValue({
        insert: jest.fn().mockResolvedValue({ error: null }),
      });

      const result = await signup('test@example.com', 'password123');

      expect(result).toEqual({
        user: { id: 'user-1', email: 'test@example.com' },
        accessToken: 'access-123',
        refreshToken: 'refresh-123',
      });
      expect(mockSupabase.auth.signUp).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
    });

    it('should throw on signup error', async () => {
      mockSupabase.auth.signUp.mockResolvedValue({
        data: { user: null, session: null },
        error: { message: 'User already exists' },
      });

      await expect(signup('test@example.com', 'password123')).rejects.toThrow('User already exists');
    });
  });

  describe('login', () => {
    it('should login user successfully', async () => {
      const mockUser = { id: 'user-1', email: 'test@example.com' };
      const mockSession = { access_token: 'access-123', refresh_token: 'refresh-123' };

      mockSupabase.auth.signInWithPassword.mockResolvedValue({
        data: { user: mockUser, session: mockSession },
        error: null,
      });

      const result = await login('test@example.com', 'password123');

      expect(result).toEqual({
        user: { id: 'user-1', email: 'test@example.com' },
        accessToken: 'access-123',
        refreshToken: 'refresh-123',
      });
    });

    it('should throw on login error', async () => {
      mockSupabase.auth.signInWithPassword.mockResolvedValue({
        data: { user: null, session: null },
        error: { message: 'Invalid credentials' },
      });

      await expect(login('test@example.com', 'wrong')).rejects.toThrow('Invalid credentials');
    });
  });

  describe('logout', () => {
    it('should logout successfully', async () => {
      mockSupabase.auth.setSession.mockResolvedValue({ error: null });
      mockSupabase.auth.signOut.mockResolvedValue({ error: null });

      await expect(logout('access-token')).resolves.not.toThrow();
      expect(mockSupabase.auth.signOut).toHaveBeenCalled();
    });

    it('should throw on logout error', async () => {
      mockSupabase.auth.setSession.mockResolvedValue({ error: null });
      mockSupabase.auth.signOut.mockResolvedValue({ error: { message: 'Logout failed' } });

      await expect(logout('access-token')).rejects.toThrow('Logout failed');
    });
  });

  describe('me', () => {
    it('should get user from token', async () => {
      const mockUser = { id: 'user-1', email: 'test@example.com' };

      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockUser },
        error: null,
      });

      const result = await me('access-token');

      expect(result).toEqual({ id: 'user-1', email: 'test@example.com' });
    });

    it('should throw on invalid token', async () => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: null },
        error: { message: 'Invalid token' },
      });

      await expect(me('bad-token')).rejects.toThrow('Invalid token');
    });
  });
});