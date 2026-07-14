import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';

import { useAuth } from '../../context/AuthContext';
import { validateRegisterForm } from '../../utils/validation';
import colors from '../../styles/colors';

export default function RegisterScreen({ navigation }) {
  const { register, loading } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const handleRegister = async () => {
    const { isValid, errors: validationErrors } = validateRegisterForm({
      name,
      email,
      password,
      confirmPassword,
    });

    setErrors(validationErrors);

    if (!isValid) return;

    try {
      setFormError('');

      await register(name, email, password);

      Alert.alert(
        'Registrasi Berhasil',
        'Silakan login menggunakan akun yang baru dibuat.',
        [
          {
            text: 'OK',
            onPress: () => navigation.replace('Login'),
          },
        ]
      );
    } catch (err) {
      setFormError(err.message);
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
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginBottom: 20 }}
        >
          <Text style={{ fontSize: 22 }}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Buat Akun Baru</Text>

        <Text style={styles.subtitle}>
          Daftar untuk mulai menggunakan KampusMarket
        </Text>

        <View style={{ marginTop: 30 }}>
          <CustomInput
            label="Nama Lengkap"
            icon="person-outline"
            placeholder="Nama Lengkap"
            value={name}
            onChangeText={setName}
            error={errors.name}
          />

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
            placeholder="Minimal 6 karakter"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />

          <CustomInput
            label="Konfirmasi Password"
            icon="lock-closed-outline"
            placeholder="Ulangi Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            error={errors.confirmPassword}
          />
        </View>

        {formError ? <Text style={styles.formError}>{formError}</Text> : null}

        <CustomButton
          title={loading ? 'Sedang Mendaftar...' : 'Daftar'}
          onPress={handleRegister}
          loading={loading}
          style={{ marginTop: 15 }}
        />

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Sudah punya akun?</Text>

          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.footerLink}>Masuk</Text>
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
    paddingTop: 60,
    paddingBottom: 40,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.black,
  },

  subtitle: {
    marginTop: 6,
    color: colors.gray,
  },

  formError: {
    color: colors.danger,
    marginTop: 15,
    textAlign: 'center',
  },

  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },

  footerText: {
    color: colors.gray,
  },

  footerLink: {
    color: colors.primary,
    marginLeft: 5,
    fontWeight: '700',
  },
});
