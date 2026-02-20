import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useSettings } from '../hooks/useSettings';
import { useExpenses } from '../hooks/useExpenses';
import { useHealth } from '../hooks/useHealth';
import { hashPIN, verifyPIN } from '../utils/security';
import { exportExpensesToCSV, exportHealthToCSV } from '../utils/csvExport';
import { getCurrentMonth } from '../utils/dateHelpers';
import { Lock, RotateCcw, Moon, Sun } from 'lucide-react';

export const SettingsPage = () => {
  const { getSetting, setSetting } = useSettings();
  const { expenses, clearMonthExpenses } = useExpenses();
  const { health, clearMonthHealth } = useHealth();
  const currentMonth = getCurrentMonth();

  const [hasPin, setHasPin] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPinModal, setShowPinModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const pin = getSetting('pin');
    setHasPin(!!pin);
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) document.documentElement.classList.add('dark');
  }, [getSetting]);

  const handleSetPin = async () => {
    setError('');
    if (newPin.length < 4) {
      setError('PIN must be at least 4 characters');
      return;
    }
    if (newPin !== confirmPin) {
      setError('PINs do not match');
      return;
    }
    const hashed = await hashPIN(newPin);
    await setSetting('pin', hashed);
    setHasPin(true);
    setShowPinModal(false);
    setNewPin('');
    setConfirmPin('');
  };

  const handleReset = async () => {
    setError('');
    const storedPin = getSetting('pin');
    if (!storedPin || !(await verifyPIN(pinInput, storedPin))) {
      setError('Incorrect PIN');
      return;
    }
    exportExpensesToCSV(expenses, currentMonth);
    exportHealthToCSV(health, currentMonth);
    await clearMonthExpenses();
    await clearMonthHealth();
    setShowResetModal(false);
    setPinInput('');
    alert('Data reset and exported!');
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', String(newDarkMode));
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <Layout title="Settings">
      <div className="space-y-4">
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Lock className="w-5 h-5" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">PIN</h2>
          </div>
          <Button onClick={() => setShowPinModal(true)} variant={hasPin ? 'secondary' : 'primary'} fullWidth>
            {hasPin ? 'Change PIN' : 'Set PIN'}
          </Button>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-3">
            <RotateCcw className="w-5 h-5" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Reset Month</h2>
          </div>
          <Button onClick={() => setShowResetModal(true)} variant="danger" fullWidth>
            Reset Current Month
          </Button>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Dark Mode</h2>
            </div>
            <button onClick={toggleDarkMode} className={`relative inline-flex h-6 w-11 rounded-full transition-colors ${darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}>
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </Card>
      </div>

      {showPinModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{hasPin ? 'Change' : 'Set'} PIN</h3>
            <div className="space-y-3">
              <input type="password" placeholder="PIN" value={newPin} onChange={(e) => setNewPin(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
              <input type="password" placeholder="Confirm PIN" value={confirmPin} onChange={(e) => setConfirmPin(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex gap-2">
                <Button onClick={handleSetPin} fullWidth>Save</Button>
                <Button onClick={() => { setShowPinModal(false); setNewPin(''); setConfirmPin(''); setError(''); }} variant="secondary" fullWidth>Cancel</Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {showResetModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Reset Month</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Enter PIN to confirm reset. Data will be exported first.</p>
            <div className="space-y-3">
              <input type="password" placeholder="PIN" value={pinInput} onChange={(e) => setPinInput(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex gap-2">
                <Button onClick={handleReset} variant="danger" fullWidth>Reset</Button>
                <Button onClick={() => { setShowResetModal(false); setPinInput(''); setError(''); }} variant="secondary" fullWidth>Cancel</Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </Layout>
  );
};
