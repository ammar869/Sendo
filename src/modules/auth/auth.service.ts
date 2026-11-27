import * as repo from './auth.repository';

export async function signup(email: string, password: string) {
  const { user, session } = await repo.signUp(email, password);
  return { user: { id: user.id, email: user.email }, accessToken: session?.access_token ?? null, refreshToken: session?.refresh_token ?? null };
}

export async function login(email: string, password: string) {
  const { user, session } = await repo.signIn(email, password);
  return { user: { id: user.id, email: user.email }, accessToken: session?.access_token ?? null, refreshToken: session?.refresh_token ?? null };
}

export async function logout(accessToken: string) {
  await repo.signOut(accessToken);
}

export async function me(accessToken: string) {
  const user = await repo.getUser(accessToken);
  return { id: user.id, email: user.email };
}
