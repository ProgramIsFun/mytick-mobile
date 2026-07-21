import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { showError } from '../utils/errors';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    showError('Render crash', {
      stack: error.stack,
    });
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={s.container}>
          <ScrollView contentContainerStyle={s.content}>
            <Text style={s.title}>Something went wrong</Text>
            <Text style={s.message}>{this.state.error?.message}</Text>
            {__DEV__ && this.state.error?.stack && (
              <Text style={s.stack}>{this.state.error.stack}</Text>
            )}
            <TouchableOpacity style={s.btn} onPress={this.handleRetry}>
              <Text style={s.btnText}>Try Again</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      );
    }

    return this.props.children;
  }
}

const __DEV__ = process.env.NODE_ENV !== 'production';

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a1a' },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#ff3b30', textAlign: 'center', marginBottom: 12 },
  message: { fontSize: 14, color: '#ccc', textAlign: 'center', marginBottom: 16 },
  stack: { fontSize: 11, color: '#888', fontFamily: 'monospace', marginBottom: 20 },
  btn: { backgroundColor: '#1a73e8', borderRadius: 8, padding: 14, alignItems: 'center' },
  btnText: { color: 'white', fontSize: 16, fontWeight: '600' },
});
