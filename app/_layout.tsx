import { Slot } from 'expo-router';
import { AuthProvider } from '../src/context/AuthContext';
import { ThemeProvider } from '../src/context/ThemeContext';
import ErrorBoundary from '../src/components/ErrorBoundary';
import { useEffect, useState } from 'react';
import { initApiUrl } from '../src/api/client';
import { View, Text } from 'react-native';

export default function Layout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initApiUrl().then(() => setReady(true));
  }, []);

  if (!ready) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Loading...</Text></View>;

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <Slot />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
