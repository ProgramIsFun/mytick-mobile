import { Alert, Platform } from 'react-native';

const __DEV__ = process.env.NODE_ENV !== 'production';

interface ErrorDetails {
  url?: string;
  method?: string;
  status?: number;
  response?: unknown;
  stack?: string;
}

export function showError(message: string, details?: ErrorDetails) {
  if (!__DEV__) {
    Alert.alert('Error', message);
    return;
  }

  const parts: string[] = [message];

  if (details?.url) parts.push(`URL: ${details.url}`);
  if (details?.method) parts.push(`Method: ${details.method}`);
  if (details?.status) parts.push(`Status: ${details.status}`);
  if (details?.response) {
    try {
      parts.push(`Response: ${JSON.stringify(details.response, null, 2)}`);
    } catch {
      parts.push('Response: [unserializable]');
    }
  }
  if (details?.stack) {
    const shortStack = details.stack.split('\n').slice(0, 5).join('\n');
    parts.push(`\nStack:\n${shortStack}`);
  }

  const body = parts.join('\n\n');
  console.error('[DevError]', body);

  if (Platform.OS === 'web') {
    window.alert(`[DEV] ${body}`);
  } else {
    Alert.alert(`[DEV] ${message}`, body, [{ text: 'OK' }]);
  }
}

export function handleNetworkError(e: unknown, url?: string): never {
  const err = e instanceof Error ? e : new Error(String(e));

  if (err.message === 'Network request failed') {
    showError('Network request failed', {
      url,
      stack: err.stack,
    });
    throw new Error(
      `Network request failed\n\nURL: ${url || 'unknown'}\n\nCheck:\n• Backend running?\n• Same WiFi?\n• Correct IP?`
    );
  }

  showError(err.message, { url, stack: err.stack });
  throw err;
}
