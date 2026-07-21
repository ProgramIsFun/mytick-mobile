import { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../src/context/AuthContext';
import { useTheme } from '../src/context/ThemeContext';
import { api, getApiUrl, setApiUrl, getDefaultApiUrl } from '../src/api/client';
import { Redirect, useRouter } from 'expo-router';

export default function Login() {
  const { user, loading, login } = useAuth();
  const { c } = useTheme();
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [showUrlSetting, setShowUrlSetting] = useState(false);
  const [apiUrl, setApiUrlState] = useState(getApiUrl());
  const tapCount = useRef(0);
  const tapTimer = useRef<ReturnType<typeof setTimeout>>();

  const handleTitleTap = () => {
    tapCount.current++;
    clearTimeout(tapTimer.current);
    if (tapCount.current >= 7) {
      tapCount.current = 0;
      router.push('/debug');
    } else {
      tapTimer.current = setTimeout(() => { tapCount.current = 0; }, 2000);
    }
  };

  const handleSaveUrl = async () => {
    const trimmed = apiUrl.trim().replace(/\/+$/, '');
    if (!trimmed) return;
    await setApiUrl(trimmed);
    Alert.alert('Saved', `API URL set to:\n${trimmed}\n\nRestart the app for full effect.`);
  };

  const handleResetUrl = async () => {
    const def = getDefaultApiUrl();
    setApiUrlState(def);
    await setApiUrl(def);
    Alert.alert('Reset', `API URL reset to default:\n${def}`);
  };

  if (loading) return <View style={[s.center, { backgroundColor: c.bg }]}><Text style={{ color: c.text }}>Loading...</Text></View>;
  if (user) return <Redirect href="/tasks" />;

  const handleSubmit = async () => {
    try {
      if (isRegister) {
        const res = await api.register({ email, password, name, username });
        await login(email, password);
      } else {
        await login(email, password);
      }
    } catch (e: any) { Alert.alert('Error', e.message); }
  };

  return (
    <View style={[s.container, { backgroundColor: c.bg }]}>
      <TouchableOpacity onPress={handleTitleTap} activeOpacity={1}>
        <Text style={[s.title, { color: c.text }]}>MyTick</Text>
      </TouchableOpacity>
      {isRegister && (
        <>
          <TextInput style={s.input} placeholder="Name" value={name} onChangeText={setName} />
          <TextInput style={s.input} placeholder="Username (e.g. john-doe)" value={username}
            onChangeText={t => setUsername(t.toLowerCase().replace(/[^a-z0-9-]/g, ''))} autoCapitalize="none" />
        </>
      )}
      <TextInput style={s.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <TextInput style={s.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity style={s.btn} onPress={handleSubmit}>
        <Text style={s.btnText}>{isRegister ? 'Register' : 'Login'}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setIsRegister(!isRegister)} style={{ marginTop: 16 }}>
        <Text style={s.link}>{isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setShowUrlSetting(!showUrlSetting)} style={{ marginTop: 20 }}>
        <Text style={s.settingsLink}>{showUrlSetting ? 'Hide Settings' : 'Backend Settings'}</Text>
      </TouchableOpacity>

      {showUrlSetting && (
        <View style={s.urlSetting}>
          <Text style={s.urlLabel}>Current: {getApiUrl()}</Text>
          <TextInput
            style={s.urlInput}
            value={apiUrl}
            onChangeText={setApiUrlState}
            placeholder={getDefaultApiUrl()}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <View style={s.urlButtons}>
            <TouchableOpacity style={s.urlBtn} onPress={handleSaveUrl}>
              <Text style={s.urlBtnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.urlBtn, s.urlResetBtn]} onPress={handleResetUrl}>
              <Text style={s.urlBtnText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <Text style={s.debugLabel}>API: {getApiUrl()}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 32 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 12, fontSize: 16 },
  btn: { backgroundColor: '#1a73e8', borderRadius: 8, padding: 14, alignItems: 'center' },
  btnText: { color: 'white', fontSize: 16, fontWeight: '600' },
  link: { color: '#1a73e8', textAlign: 'center' },
  debugLabel: { fontSize: 11, color: '#aaa', textAlign: 'center', marginTop: 24 },
  settingsLink: { fontSize: 13, color: '#888', textAlign: 'center' },
  urlSetting: { marginTop: 12, padding: 12, backgroundColor: '#f5f5f5', borderRadius: 8 },
  urlLabel: { fontSize: 11, color: '#666', marginBottom: 8 },
  urlInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 10, fontSize: 13, fontFamily: 'monospace', backgroundColor: '#fff' },
  urlButtons: { flexDirection: 'row', gap: 8, marginTop: 8 },
  urlBtn: { flex: 1, backgroundColor: '#1a73e8', borderRadius: 6, padding: 10, alignItems: 'center' },
  urlResetBtn: { backgroundColor: '#888' },
  urlBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
