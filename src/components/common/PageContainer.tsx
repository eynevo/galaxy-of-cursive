import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  showStars?: boolean;
}

export function PageContainer({
  children,
  className = '',
  showStars = true,
}: PageContainerProps) {
  return (
    <motion.div
      className={`
        flex-1 flex flex-col
        h-screen h-[100dvh] max-h-screen max-h-[100dvh]
        overflow-hidden
        safe-area-top safe-area-bottom
        ${showStars ? 'stars-bg' : ''}
        ${className}
      `}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

interface PageHeaderProps {
  title: string;
  onBack?: () => void;
  rightElement?: ReactNode;
}

export function PageHeader({ title, onBack, rightElement }: PageHeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-black/20 backdrop-blur-sm safe-area-top">
      <div className="w-10">
        {onBack && (
          <motion.button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </motion.button>
        )}
      </div>

      <h1 className="text-xl font-bold text-white text-center flex-1">{title}</h1>

      <div className="w-10 flex justify-end">
        {rightElement}
      </div>
    </header>
  );
}

interface PageContentProps {
  children: ReactNode;
  className?: string;
  scrollable?: boolean;
}

export function PageContent({
  children,
  className = '',
  scrollable = true,
}: PageContentProps) {
  return (
    <main
      className={`
        flex-1
        ${scrollable ? 'overflow-y-auto' : 'overflow-hidden'}
        safe-area-bottom
        ${className}
      `}
    >
      {children}
    </main>
  );
}
