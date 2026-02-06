import { motion } from 'framer-motion';

interface ToolBarProps {
  onUndo: () => void;
  onClear: () => void;
  onHint: () => void;
  canUndo: boolean;
  canClear: boolean;
}

export function ToolBar({ onUndo, onClear, onHint, canUndo, canClear }: ToolBarProps) {
  return (
    <div className="flex justify-center gap-4">
      <ToolButton
        icon="↩"
        label="Undo"
        onClick={onUndo}
        disabled={!canUndo}
      />
      <ToolButton
        icon="🗑"
        label="Clear"
        onClick={onClear}
        disabled={!canClear}
      />
      <ToolButton
        icon="💡"
        label="Hint"
        onClick={onHint}
      />
    </div>
  );
}

interface ToolButtonProps {
  icon: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

function ToolButton({ icon, label, onClick, disabled = false }: ToolButtonProps) {
  return (
    <motion.button
      className={`
        flex flex-col items-center justify-center
        w-16 h-16 rounded-xl
        bg-[var(--color-surface)]
        transition-all
        ${disabled ? 'opacity-40 cursor-not-allowed' : 'hover:bg-[var(--color-surface-elevated)]'}
      `}
      whileTap={disabled ? undefined : { scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-xs text-[var(--color-text-secondary)] mt-1">{label}</span>
    </motion.button>
  );
}
