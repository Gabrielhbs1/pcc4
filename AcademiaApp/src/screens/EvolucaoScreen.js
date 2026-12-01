import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import api from '../services/api';
import { colors } from '../theme/colors';

export default function EvolucaoScreen({ route, navigation }) {
  const { user } = useContext(AuthContext);
  
  // Se o professor acessou, ele passou o alunoId pela rota. Se é aluno, usamos o ID dele.
  const alunoId = route.params?.alunoId || user?.id;
  const isProfessor = user?.tipo === 'professor';

  const [evolucao, setEvolucao] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEvolucao() {
      try {
        // Rota hipotética no backend para buscar o histórico de avaliações
        const response = await api.get(`/alunos/${alunoId}/evolucao`);
        setEvolucao(response.data);
      } catch (error) {
        console.log('Erro ao buscar evolução', error);
      } finally {
        setLoading(false);
      }
    }
    loadEvolucao();
  }, [alunoId]);

  // Função para o professor adicionar um novo registro (Ex: pesagem)
  function adicionarRegistro() {
    // Para simplificar, usamos o Alert.prompt. Em um TCC mais avançado, use um Modal.
    if (!isProfessor) return;

    alert('Funcionalidade de adicionar medida (Integrar com Modal no futuro)');
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Evolução</Text>
        <Text style={styles.headerSubtitle}>
          {isProfessor ? `Aluno(a): ${route.params?.nome || 'Selecionado'}` : 'Seu histórico de progresso'}
        </Text>
      </View>

      <FlatList
        data={evolucao}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 20 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum registro de evolução encontrado.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.data}>{item.data_avaliacao}</Text>
              <Text style={styles.autor}>Por: {item.professor_nome || 'Prof.'}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.label}>Peso:</Text>
              <Text style={styles.value}>{item.peso} kg</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Gordura Corporal:</Text>
              <Text style={styles.value}>{item.gordura}%</Text>
            </View>
            {item.observacao && (
              <View style={styles.obsContainer}>
                <Text style={styles.obsText}>"{item.observacao}"</Text>
              </View>
            )}
          </View>
        )}
      />

      {/* Botão de adicionar medida (Só aparece para o professor) */}
      {isProfessor && (
        <TouchableOpacity style={styles.fab} onPress={adicionarRegistro}>
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: colors.white },
  headerSubtitle: { fontSize: 14, color: colors.white, opacity: 0.8, marginTop: 5 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: colors.success, // Linha verde indicando progresso
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  data: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  autor: { fontSize: 12, color: colors.textLight },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 2 },
  label: { fontSize: 15, color: colors.textLight },
  value: { fontSize: 15, fontWeight: 'bold', color: colors.text },
  obsContainer: { marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#EEE' },
  obsText: { fontSize: 13, fontStyle: 'italic', color: colors.textLight },
  emptyText: { textAlign: 'center', color: colors.textLight, marginTop: 40 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: colors.success,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  fabText: { color: colors.white, fontSize: 28, fontWeight: 'bold' },
});