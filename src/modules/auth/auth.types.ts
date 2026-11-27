export interface AuthUser { id: string; email: string | null; }
export interface SignupResult { user: AuthUser; accessToken: string | null; refreshToken: string | null; }
export interface LoginResult { user: AuthUser; accessToken: string | null; refreshToken: string | null; }
