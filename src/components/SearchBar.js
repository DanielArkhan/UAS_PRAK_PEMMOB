import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import colors from '../styles/colors';

export default function SearchBar({
  value,
  onChangeText,
  onFilterPress,
  placeholder = 'Cari produk...',
}) {
  return (
    <View style={styles.row}>
      <View style={styles.searchBox}>
        <Ionicons
          name="search"
          size={18}
          color={colors.gray}
        />

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.gray}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
          returnKeyType="search"
        />

        {value.length > 0 && (
          <TouchableOpacity
            onPress={() => onChangeText('')}
          >
            <Ionicons
              name="close-circle"
              size={18}
              color={colors.gray}
            />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        style={styles.filterBtn}
        onPress={onFilterPress}
      >
        <Ionicons
          name="options-outline"
          size={20}
          color={colors.white}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({

  row:{
    flexDirection:'row',
    alignItems:'center',
    paddingHorizontal:20,
    marginTop:10,
  },

  searchBox:{
    flex:1,
    flexDirection:'row',
    alignItems:'center',
    backgroundColor:colors.cardBg,
    borderRadius:14,
    paddingHorizontal:14,
    height:48,
  },

  input:{
    flex:1,
    marginLeft:8,
    fontSize:15,
    color:colors.black,
  },

  filterBtn:{
    width:48,
    height:48,
    marginLeft:10,
    borderRadius:14,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:colors.black,
  },

});