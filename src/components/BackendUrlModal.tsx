import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getApiUrl, getDefaultApiUrl, setApiUrl, resetApiUrl } from '../api/client';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function BackendUrlModal({ visible, onClose }: Props) {
  const [url, setUrl] = useState('');
  const [current, setCurrent] = useState('');

  useEffect(() => {
    if (visible) {
      const currentUrl = getApiUrl();
      setCurrent(currentUrl);
      setUrl(currentUrl);
    }
  }, [visible]);

  const handleSave = async () => {
    const trimmed = url.trim().replace(/\/+$/, '');
    if (!trimmed) return;
    await setApiUrl(trimmed);
    setCurrent(trimmed);
    Alert.alert('Saved', `API URL set to:\n${trimmed}\n\nRestart the app for full effect.`);
    onClose();
  };

  const handleReset = async () => {
    await resetApiUrl();
    const def = getDefaultApiUrl();
    setUrl(def);
    setCurrent(def);
    Alert.alert('Reset', `API URL reset to default:\n${def}`);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Backend URL</Text>
          <Text style={styles.label}>Current</Text>
          <Text style={styles.value}>{current}</Text>
          <Text style={styles.label}>New URL</Text>
          <TextInput
            style={styles.input}
            value={url}
            onChangeText={setUrl}
            placeholder="https://your-proxy.com/api"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
          />
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
              <Text style={styles.btnText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  container: { backgroundColor: '#fff', borderRadius: 12, padding: 20, width: '85%', maxWidth: 400 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  label: { fontSize: 12, color: '#888', marginTop: 8 },
  value: { fontSize: 13, fontFamily: 'monospace', color: '#333', marginTop: 2 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 14, marginTop: 8, fontFamily: 'monospace' },
  buttons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 16 },
  cancelBtn: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
  cancelText: { color: '#666', fontWeight: '600' },
  resetBtn: { backgroundColor: '#FF3B30', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
  saveBtn: { backgroundColor: '#007AFF', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '600' },
});
