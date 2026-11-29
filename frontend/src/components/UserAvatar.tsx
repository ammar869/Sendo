import { type User } from '../api';

type UserAvatarProps = {
  user: { id: string; full_name?: string | null; avatar_url?: string | null } | null;
  size?: number;
  className?: string;
};

export function UserAvatar({ user, size = 32, className }: UserAvatarProps) {
  const initials = user?.full_name
    ? user.full_name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : user?.id?.slice(0, 2).toUpperCase() ?? '?';
  const color = avatarColor(user?.id ?? '');
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: user?.avatar_url ? 'transparent' : color,
        color: user?.avatar_url ? 'transparent' : '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: Math.max(10, size * 0.35),
        fontWeight: 600,
        overflow: 'hidden',
        flexShrink: 0,
        ...(user?.avatar_url && { backgroundImage: `url(${user.avatar_url})`, backgroundSize: 'cover', backgroundPosition: 'center' }),
      }}
    >
      {user?.avatar_url ? null : initials}
    </div>
  );
}

function avatarColor(id: string) {
  const colors = [
    '#75b5a8', '#7cb342', '#f57c00', '#d81b60', '#8e24aa', '#5c6bc0', '#26a69a', '#ff7043', '#42a5f5', '#66bb6a',
  ];
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}
