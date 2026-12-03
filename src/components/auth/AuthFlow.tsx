 import { useState } from 'react';
import WelcomeScreen from '@/components/auth/WelcomeScreen';
import OtpScreen from '@/components/auth/OtpScreen';

export default function AuthFlow() {
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

  if (pendingEmail) {
    return <OtpScreen email={pendingEmail} onBack={() => setPendingEmail(null)} />;
  }
  return <WelcomeScreen onCodeSent={setPendingEmail} />;
}
