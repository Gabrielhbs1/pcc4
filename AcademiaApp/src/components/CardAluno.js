import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

export default function CardAluno({ aluno, onVerFicha, onVerEvolucao }) {
  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{aluno.nome ? aluno.nome.charAt(0).toUpperCase() : 'A'}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.nome} numberOfLines={1}>{aluno.nome}</Text>
          <Text style={styles.objetivo} numberOfLines={1}>{aluno.objetivo || 'Sem objetivo'}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.buttonAction} onPress={onVerFicha}>
          <Text style={styles.buttonText}>FICHA</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonAction} onPress={onVerEvolucao}>
          <Text style={styles.buttonText}>EVOLUÇÃO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
  infoContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarText: { color: colors.white, fontSize: 20, fontWeight: 'bold' },
  nome: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  objetivo: { fontSize: 14, color: colors.textLight, marginTop: 4 },
  actions: { flexDirection: 'row', gap: 10 },
  buttonAction: { flex: 1, backgroundColor: colors.secondary, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: colors.white, fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
});