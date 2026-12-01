import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import api from '../services/api';
import { colors } from '../theme/colors';

export default function FichaTreinoScreen({ route }) {
  const { alunoId, nome } = route.params;
  const [exercicios, setExercicios] = useState([]);

  useEffect(() => {
    loadFicha();
  }, []);

  async function loadFicha() {
    try {
      // Rota hipotética que você vai criar no Backend
      const response = await api.get(`/alunos/${alunoId}/ficha`);
      setExercicios(response.data);
    } catch (error) {
      alert('Erro ao carregar ficha');
    }
  }

  function adicionarExercicio() {
    // Exemplo simples com prompt nativo (No TCC ideal seria uma tela de modal)
    Alert.prompt(
      'Novo Exercício',
      'Digite o nome, séries e repetições (Ex: Supino 3x12)',
      async (text) => {
        if (!text) return;
        try {
          await api.post(`/alunos/${alunoId}/ficha`, { descricao: text });
          loadFicha(); // Recarrega a lista
        } catch (error) {
          alert('Erro ao adicionar exercício');
        }
      }
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ficha: {nome}</Text>
      </View>

      <FlatList
        data={exercicios}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 20 }}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum exercício cadastrado.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.exercicio}>{item.descricao}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={adicionarExercicio}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 20, backgroundColor: colors.secondary },
  headerTitle: { fontSize: 20, color: colors.white, fontWeight: 'bold' },
  card: { backgroundColor: colors.white, padding: 15, borderRadius: 8, marginBottom: 10, elevation: 2 },
  exercicio: { fontSize: 16, color: colors.text, fontWeight: '500' },
  fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: colors.primary, width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  fabText: { color: colors.white, fontSize: 28, fontWeight: 'bold' },
  empty: { textAlign: 'center', color: colors.textLight, marginTop: 50 },
});