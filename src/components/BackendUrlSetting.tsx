import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getApiUrl, setApiUrl, getDefaultApiUrl } from '../api/client';

interface Props {
  onUrlChange?: (url: string) => void;
}

export default function BackendUrlSetting({ onUrlChange }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [url, setUrl] = useState(getApiUrl());

  const handleSave = async () => {
    const trimmed = url.trim().replace(/\/+$/, '');
    if (!trimmed) return;
    await setApiUrl(trimmed);
    onUrlChange?.(trimmed);
    Alert.alert('Saved', `API URL set to:\n${trimmed}\n\nRestart the app for full effect.`);
  };

  const handleReset = async () => {
    const def = getDefaultApiUrl();
    setUrl(def);
    await setApiUrl(def);
    onUrlChange?.(def);
    Alert.alert('Reset', `API URL reset to default:\n${def}`);
  };

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => setExpanded(!expanded)}>
        <Text style={s.link}>{expanded ? 'Hide Settings' : 'Backend Settings'}</Text>
      </TouchableOpacity>

      {expanded && (
        <View style={s.panel}>
          <Text style={s.label}>Current: {getApiUrl()}</Text>
          <TextInput
            style={s.input}
            value={url}
            onChangeText={setUrl}
            placeholder={getDefaultApiUrl()}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <View style={s.buttons}>
            <TouchableOpacity style={s.btn} onPress={handleSave}>
              <Text style={s.btnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.btn, s.resetBtn]} onPress={handleReset}>
              <Text style={s.btnText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { alignItems: 'center', marginTop: 20 },
  link: { fontSize: 13, color: '#888' },
  panel: { width: '100%', marginTop: 12, padding: 12, backgroundColor: '#f5f5f5', borderRadius: 8 },
  label: { fontSize: 11, color: '#666', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 10, fontSize: 13, fontFamily: 'monospace', backgroundColor: '#fff' },
  buttons: { flexDirection: 'row', gap: 8, marginTop: 8 },
  btn: { flex: 1, backgroundColor: '#1a73e8', borderRadius: 6, padding: 10, alignItems: 'center' },
  resetBtn: { backgroundColor: '#888' },
  btnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
