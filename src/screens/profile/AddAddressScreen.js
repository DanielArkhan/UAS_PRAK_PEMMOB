import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import colors from '../../styles/colors';

export default function AddAddressScreen({ navigation }) {
  const [name, setName] = useState('');

  const [phone, setPhone] = useState('');

  const [address, setAddress] = useState('');

  const saveAddress = () => {
    const newAddress = {
      name,

      phone,

      address,
    };

    console.log(newAddress);

    navigation.goBack();
  };

  return (
    <View style={styles.screen}>
      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tambah Alamat</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Nama Penerima</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan nama"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Nomor Telepon</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan nomor telepon"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.label}>Alamat Lengkap</Text>

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Masukkan alamat"
          multiline
          value={address}
          onChangeText={setAddress}
        />

        <TouchableOpacity style={styles.button} onPress={saveAddress}>
          <Ionicons name="save-outline" size={20} color="#fff" />

          <Text style={styles.buttonText}>Simpan Alamat</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,

    backgroundColor: colors.white,
  },

  header: {
    paddingHorizontal: 20,

    paddingTop: 16,

    paddingBottom: 12,
  },

  headerTitle: {
    fontSize: 18,

    fontWeight: '700',

    color: colors.black,

    textAlign: 'center',
  },

  form: {
    marginHorizontal: 20,

    marginTop: 20,
  },

  label: {
    fontSize: 14,

    fontWeight: '700',

    color: colors.black,

    marginBottom: 8,

    marginTop: 15,
  },

  input: {
    backgroundColor: colors.cardBg,

    borderRadius: 14,

    paddingHorizontal: 15,

    height: 50,

    fontSize: 14,

    color: colors.black,
  },

  textArea: {
    height: 100,

    textAlignVertical: 'top',

    paddingTop: 15,
  },

  button: {
    marginTop: 30,

    height: 50,

    borderRadius: 26,

    backgroundColor: colors.primary,

    flexDirection: 'row',

    justifyContent: 'center',

    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',

    fontWeight: '700',

    marginLeft: 8,
  },
});
