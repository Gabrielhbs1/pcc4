import React from 'react';
import { TextInput, StyleSheet, View, Text } from 'react-native';
import { colors } from '../theme/colors';

export default function Input({ label, ...props }) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label.toUpperCase()}</Text>}
      <TextInput 
        style={styles.input} 
        placeholderTextColor={colors.textLight}
        {...props} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  label: { color: colors.textLight, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 8 },
  input: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
});