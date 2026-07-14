import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { useAuth } from '../../context/AuthContext';
import colors from '../../styles/colors';
import { APP_NAME } from '../../utils/constants';
import { validateLoginForm } from '../../utils/validation';

export default function LoginScreen({ navigation }) {
  const { login, loading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const handleLogin = async () => {
    const { isValid, errors: validationErrors } = validateLoginForm({
      email,
      password,
    });

    setErrors(validationErrors);

    if (!isValid) return;

    try {
      setFormError('');

      await login(email.trim(), password);
    } catch (err) {
      setFormError(err.message || 'Login gagal');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.logo}>{APP_NAME}</Text>

        <Text style={styles.title}>Selamat Datang 👋</Text>

        <Text style={styles.subtitle}>
          Login menggunakan akun yang telah didaftarkan
        </Text>

        <View style={{ marginTop: 30 }}>
          <CustomInput
            label="Email"
            icon="mail-outline"
            placeholder="nama@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <CustomInput
            label="Password"
            icon="lock-closed-outline"
            placeholder="Masukkan Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />
        </View>

        {formError ? <Text style={styles.formError}>{formError}</Text> : null}

        <CustomButton
          title={loading ? 'Sedang Login...' : 'Masuk'}
          onPress={handleLogin}
          loading={loading}
          style={{ marginTop: 15 }}
        />

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Belum punya akun?</Text>

          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.footerLink}>Daftar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },

  logo: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 40,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.black,
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: colors.gray,
  },

  formError: {
    marginTop: 15,
    color: colors.danger,
    textAlign: 'center',
  },

  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },

  footerText: {
    color: colors.gray,
  },

  footerLink: {
    color: colors.primary,
    fontWeight: '700',
    marginLeft: 5,
  },
});
