import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent, Button } from '../components/common';

export function FreeWrite() {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <PageHeader title="Quick Practice" onBack={() => navigate('/menu')} />

      <PageContent className="p-6 flex flex-col items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-6xl mb-4">✍️</div>
          <h2 className="text-2xl font-bold text-white mb-2">Free Practice Mode</h2>
          <p className="text-[var(--color-text-secondary)] mb-8">
            Coming soon! Practice any letter you want.
          </p>
          <Button onClick={() => navigate('/galaxy')}>
            Go to Letter Galaxy
          </Button>
        </motion.div>
      </PageContent>
    </PageContainer>
  );
}
