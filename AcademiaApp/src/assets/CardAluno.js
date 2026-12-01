import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

export default function CardAluno({ aluno, onVerFicha, onVerEvolucao }) {
  return (
    <View style={styles.card}>
      {/* Cabeçalho do Card com Avatar e Nome */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {aluno.nome ? aluno.nome.charAt(0).toUpperCase() : 'A'}
          </Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.nome} numberOfLines={1}>{aluno.nome}</Text>
          <Text style={styles.email} numberOfLines={1}>{aluno.email}</Text>
        </View>
      </View>

      {/* Área de Ações */}
      <View style={styles.actions}>
        <TouchableOpacity 
          style={[styles.button, styles.buttonFicha]} 
          onPress={onVerFicha}
        >
          <Text style={styles.buttonText}>📋 Ficha</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.buttonEvolucao]} 
          onPress={onVerEvolucao}
        >
          <Text style={styles.buttonText}>📈 Evolução</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  infoContainer: {
    flex: 1, // Pega o espaço restante para não estourar a tela
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  email: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingTop: 15,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonFicha: {
    backgroundColor: colors.primary,
    marginRight: 8, // Espaço entre os botões
  },
  buttonEvolucao: {
    backgroundColor: colors.secondary,
    marginLeft: 8,
  },
  buttonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
});