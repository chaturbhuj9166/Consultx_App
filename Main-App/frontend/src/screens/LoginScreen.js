import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import AppButton from '../components/AppButton';
import Screen from '../components/Screen';
import { useAuth } from '../context/AuthContext';
import { healthRequest } from '../services/authService';
import { API_BASE_URL, isApiConfigured } from '../config/apiConfig';
import { getApiErrorMessage } from '../utils/apiError';
import { colors, shadow } from '../utils/theme';

export default function LoginScreen() {
  const { login, register, authLoading } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('login');

  const handleSubmit = async () => {
    if (!username.trim() || password.length < 4) {
      Alert.alert('Check details', 'Enter a username and a password with at least 4 characters.');
      return;
    }

    try {
      if (mode === 'register') {
        await register(username, password);
      } else {
        await login(username, password);
      }
    } catch (error) {
      Alert.alert(mode === 'register' ? 'Registration failed' : 'Login failed', getApiErrorMessage(error));
    }
  };

  const testConnection = async () => {
    try {
      const data = await healthRequest();
      Alert.alert('API connected', `${data.service} is online.`);
    } catch (error) {
      Alert.alert('API not reachable', `${getApiErrorMessage(error)}\n\nAPI URL: ${API_BASE_URL}`);
    }
  };

  return (
    <Screen scroll={false}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
        <View style={styles.brandBlock}>
          <Text style={styles.logo}>CX</Text>
          <Text style={styles.title}>ConsultX Attendance</Text>
          <Text style={styles.subtitle}>Secure employee punch clock</Text>
        </View>

        <View style={styles.form}>
          {!isApiConfigured ? (
            <Text style={styles.warning}>Set EXPO_PUBLIC_API_URL in frontend/.env before testing on a phone.</Text>
          ) : null}

          <View style={styles.switchRow}>
            <Text
              onPress={() => setMode('login')}
              style={[styles.switchItem, mode === 'login' && styles.switchActive]}
            >
              Sign In
            </Text>
            <Text
              onPress={() => setMode('register')}
              style={[styles.switchItem, mode === 'register' && styles.switchActive]}
            >
              Register
            </Text>
          </View>

          <Text style={styles.label}>Username</Text>
          <TextInput
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="employee.name"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Password"
            placeholderTextColor={colors.muted}
            autoCapitalize="none"
            style={styles.input}
          />

          <AppButton
            title={mode === 'register' ? 'Create Account' : 'Sign In'}
            onPress={handleSubmit}
            loading={authLoading}
            style={styles.button}
          />
          <AppButton title="Test API Connection" variant="ghost" onPress={testConnection} style={styles.testButton} />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 22
  },
  brandBlock: {
    marginBottom: 34
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: colors.accent,
    color: colors.background,
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
    textAlignVertical: 'center',
    overflow: 'hidden',
    marginBottom: 20
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    marginTop: 8
  },
  form: {
    backgroundColor: colors.panel,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    ...shadow
  },
  warning: {
    color: colors.warning,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
    marginBottom: 12
  },
  switchRow: {
    flexDirection: 'row',
    backgroundColor: colors.panelSoft,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
    marginBottom: 10
  },
  switchItem: {
    flex: 1,
    borderRadius: 12,
    color: colors.muted,
    fontSize: 14,
    fontWeight: '900',
    overflow: 'hidden',
    paddingVertical: 12,
    textAlign: 'center'
  },
  switchActive: {
    backgroundColor: colors.accent,
    color: colors.background
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 8,
    marginTop: 12
  },
  input: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: colors.panelSoft,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingHorizontal: 16,
    fontSize: 16
  },
  button: {
    marginTop: 22
  },
  testButton: {
    marginTop: 12
  }
});
