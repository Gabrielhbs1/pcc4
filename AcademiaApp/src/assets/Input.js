import React from 'react';
import { TextInput, StyleSheet, View, Text } from 'react-native';
import { colors } from '../theme/colors';

export default function Input({ label, ...props }) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput 
        style={styles.input} 
        placeholderTextColor={colors.textLight}
        {...props} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 15 },
  label: { color: colors.text, fontWeight: '600', marginBottom: 5 },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: colors.text,
  },
});