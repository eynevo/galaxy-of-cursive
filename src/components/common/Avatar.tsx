import { motion } from 'framer-motion';
import type { Avatar as AvatarType } from '../../types';

// Available avatars
export const AVATARS: AvatarType[] = [
  { id: 'rocket', emoji: '🚀', name: 'Rocket' },
  { id: 'star', emoji: '⭐', name: 'Star' },
  { id: 'moon', emoji: '🌙', name: 'Moon' },
  { id: 'planet', emoji: '🪐', name: 'Planet' },
  { id: 'alien', emoji: '👽', name: 'Alien' },
  { id: 'astronaut', emoji: '👨‍🚀', name: 'Astronaut' },
  { id: 'ufo', emoji: '🛸', name: 'UFO' },
  { id: 'comet', emoji: '☄️', name: 'Comet' },
];

export function getAvatarById(id: string): AvatarType | undefined {
  return AVATARS.find(a => a.id === id);
}

interface AvatarProps {
  avatarId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  selected?: boolean;
  onClick?: () => void;
}

export function Avatar({
  avatarId,
  size = 'md',
  selected = false,
  onClick,
}: AvatarProps) {
  const avatar = getAvatarById(avatarId);

  const sizeStyles = {
    sm: 'w-10 h-10 text-xl',
    md: 'w-14 h-14 text-2xl',
    lg: 'w-20 h-20 text-4xl',
    xl: 'w-28 h-28 text-5xl',
  };

  const baseClasses = `
    flex items-center justify-center
    rounded-full
    bg-[var(--color-surface)]
    ${selected ? 'ring-4 ring-[var(--color-primary)]' : ''}
    ${onClick ? 'cursor-pointer hover:bg-[var(--color-surface-elevated)]' : ''}
    transition-all duration-200
  `;

  const Component = onClick ? motion.button : motion.div;

  return (
    <Component
      className={`${baseClasses} ${sizeStyles[size]}`}
      onClick={onClick}
      whileTap={onClick ? { scale: 0.95 } : undefined}
      animate={selected ? { scale: [1, 1.1, 1] } : undefined}
    >
      {avatar?.emoji || '❓'}
    </Component>
  );
}

interface AvatarSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export function AvatarSelector({ selectedId, onSelect }: AvatarSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {AVATARS.map(avatar => (
        <motion.div
          key={avatar.id}
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Avatar
            avatarId={avatar.id}
            size="lg"
            selected={selectedId === avatar.id}
            onClick={() => onSelect(avatar.id)}
          />
          <span className="text-xs text-[var(--color-text-secondary)]">
            {avatar.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
