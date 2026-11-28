export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface UpdateProfileInput {
  full_name?: string | null;
  avatar_url?: string | null;
  bio?: string | null;
}
