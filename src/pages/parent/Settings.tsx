import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent, Button } from '../../components/common';
import { useSettingsStore } from '../../stores/settingsStore';

export function ParentSettings() {
  const navigate = useNavigate();
  const settings = useSettingsStore(state => state.settings);
  const isPinVerified = useSettingsStore(state => state.isPinVerified);
  const toggleSound = useSettingsStore(state => state.toggleSound);
  const toggleHaptic = useSettingsStore(state => state.toggleHaptic);
  const toggleStrokeGuides = useSettingsStore(state => state.toggleStrokeGuides);
  const toggleAdaptive = useSettingsStore(state => state.toggleAdaptive);
  const updateBreakReminder = useSettingsStore(state => state.updateBreakReminder);
  const updatePin = useSettingsStore(state => state.updatePin);

  const [showPinChange, setShowPinChange] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinError, setPinError] = useState('');

  if (!isPinVerified) {
    navigate('/parent/pin');
    return null;
  }

  const handlePinChange = async () => {
    if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
      setPinError('PIN must be 4 digits');
      return;
    }
    if (newPin !== confirmPin) {
      setPinError('PINs do not match');
      return;
    }

    await updatePin(newPin);
    setShowPinChange(false);
    setNewPin('');
    setConfirmPin('');
    setPinError('');
  };

  if (!settings) return null;

  return (
    <PageContainer>
      <PageHeader
        title="App Settings"
        onBack={() => navigate('/parent/dashboard')}
      />

      <PageContent className="p-6">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Sound & Feedback */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4">Sound & Feedback</h2>
            <div className="bg-[var(--color-surface)] rounded-xl divide-y divide-[var(--color-surface-elevated)]">
              <ToggleSetting
                label="Sound Effects"
                description="Play sounds for actions and feedback"
                enabled={settings.soundEnabled}
                onToggle={toggleSound}
              />
              <ToggleSetting
                label="Haptic Feedback"
                description="Vibrate on touch interactions"
                enabled={settings.hapticEnabled}
                onToggle={toggleHaptic}
              />
            </div>
          </section>

          {/* Practice Settings */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4">Practice Settings</h2>
            <div className="bg-[var(--color-surface)] rounded-xl divide-y divide-[var(--color-surface-elevated)]">
              <ToggleSetting
                label="Show Stroke Guides"
                description="Display numbered stroke order guides"
                enabled={settings.showStrokeGuides}
                onToggle={toggleStrokeGuides}
              />
              <ToggleSetting
                label="Adaptive Difficulty"
                description="Enable adaptive tolerance for all profiles"
                enabled={settings.adaptiveEnabled}
                onToggle={toggleAdaptive}
              />

              {/* Break Reminder */}
              <div className="p-4">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <p className="text-white font-medium">Break Reminder</p>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      Remind to take a break
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {[0, 15, 20, 30].map(minutes => (
                    <motion.button
                      key={minutes}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                        settings.breakReminderMinutes === minutes
                          ? 'bg-[var(--color-primary)] text-white'
                          : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)]'
                      }`}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateBreakReminder(minutes)}
                    >
                      {minutes === 0 ? 'Off' : `${minutes}m`}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Security */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4">Security</h2>
            <div className="bg-[var(--color-surface)] rounded-xl p-4">
              {!showPinChange ? (
                <Button
                  variant="ghost"
                  fullWidth
                  onClick={() => setShowPinChange(true)}
                >
                  Change Parent PIN
                </Button>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-[var(--color-text-secondary)] mb-2 block">
                      New PIN
                    </label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--color-surface-elevated)] text-white text-center text-2xl tracking-widest"
                      placeholder="----"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[var(--color-text-secondary)] mb-2 block">
                      Confirm PIN
                    </label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={confirmPin}
                      onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--color-surface-elevated)] text-white text-center text-2xl tracking-widest"
                      placeholder="----"
                    />
                  </div>
                  {pinError && (
                    <p className="text-red-400 text-sm text-center">{pinError}</p>
                  )}
                  <div className="flex gap-3">
                    <Button
                      variant="ghost"
                      fullWidth
                      onClick={() => {
                        setShowPinChange(false);
                        setNewPin('');
                        setConfirmPin('');
                        setPinError('');
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      fullWidth
                      onClick={handlePinChange}
                      disabled={newPin.length !== 4 || confirmPin.length !== 4}
                    >
                      Save
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* About */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4">About</h2>
            <div className="bg-[var(--color-surface)] rounded-xl p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-[var(--color-text-secondary)]">Version</span>
                <span className="text-white">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-secondary)]">Style</span>
                <span className="text-white">D'Nealian Cursive</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-secondary)]">Letters</span>
                <span className="text-white">52 (a-z, A-Z)</span>
              </div>
            </div>
          </section>
        </motion.div>
      </PageContent>
    </PageContainer>
  );
}

interface ToggleSettingProps {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}

function ToggleSetting({ label, description, enabled, onToggle }: ToggleSettingProps) {
  return (
    <div className="flex items-center justify-between p-4">
      <div>
        <p className="text-white font-medium">{label}</p>
        <p className="text-sm text-[var(--color-text-secondary)]">{description}</p>
      </div>
      <motion.button
        className={`w-14 h-8 rounded-full p-1 transition-colors ${
          enabled
            ? 'bg-[var(--color-primary)]'
            : 'bg-[var(--color-surface-elevated)]'
        }`}
        onClick={onToggle}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="w-6 h-6 rounded-full bg-white shadow"
          animate={{ x: enabled ? 22 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </motion.button>
    </div>
  );
}
