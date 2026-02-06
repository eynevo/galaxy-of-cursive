import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent } from '../../components/common';
import { useSettingsStore } from '../../stores/settingsStore';

export function PinEntry() {
  const navigate = useNavigate();
  const verifyPin = useSettingsStore(state => state.verifyPin);
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleKeyPress = (digit: string) => {
    if (pin.length < 4) {
      const newPin = pin + digit;
      setPin(newPin);
      setError(false);

      if (newPin.length === 4) {
        setTimeout(() => {
          if (verifyPin(newPin)) {
            navigate('/parent/dashboard');
          } else {
            setError(true);
            setPin('');
            setTimeout(() => setError(false), 2000);
          }
        }, 100);
      }
    }
  };

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  return (
    <PageContainer>
      <PageHeader title="Parent Access" onBack={() => navigate('/menu')} />

      <PageContent className="p-6 flex flex-col items-center justify-center">
        <motion.div
          className="text-center max-w-xs w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-[var(--color-text-secondary)] mb-6">
            Enter your PIN to access parent settings
          </p>

          <div className="flex justify-center gap-3 mb-8">
            {[0, 1, 2, 3].map(i => (
              <motion.div
                key={i}
                className={`w-4 h-4 rounded-full ${
                  error
                    ? 'bg-[var(--color-error)]'
                    : pin.length > i
                    ? 'bg-[var(--color-primary)]'
                    : 'bg-[var(--color-surface)]'
                }`}
                animate={error ? { x: [0, -5, 5, -5, 5, 0] } : undefined}
                transition={{ duration: 0.4 }}
              />
            ))}
          </div>

          {error && (
            <motion.p
              className="text-[var(--color-error)] text-sm mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Incorrect PIN. Try again.
            </motion.p>
          )}

          <div className="grid grid-cols-3 gap-3">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '←'].map(
              digit => (
                <motion.button
                  key={digit || 'empty'}
                  className={`
                    h-16 text-2xl font-semibold rounded-xl
                    ${
                      digit === ''
                        ? 'invisible'
                        : 'bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)]'
                    }
                    transition-colors
                  `}
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    digit === '←' ? handleBackspace() : digit && handleKeyPress(digit)
                  }
                  disabled={digit === ''}
                >
                  {digit}
                </motion.button>
              )
            )}
          </div>

          <p className="mt-8 text-xs text-[var(--color-text-secondary)]">
            Default PIN: 1234
          </p>
        </motion.div>
      </PageContent>
    </PageContainer>
  );
}
