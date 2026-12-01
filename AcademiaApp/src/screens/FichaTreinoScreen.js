import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../services/api';
import { colors } from '../theme/colors';

export default function FichaTreinoScreen({ route }) {
  const { alunoId, nome } = route.params; 
  const [treinos, setTreinos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFicha();
  }, []);

  async function loadFicha() {
    try {
      // Busca os treinos do aluno no C#
      const response = await api.get(`/Treinos/GetTreinosPorAluno/${alunoId}`);
      setTreinos(response.data);
    } catch (error) {
      alert('Erro ao carregar a ficha.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>FICHA DE TREINO</Text>
        <Text style={styles.headerTitle}>{nome}</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={treinos}
          keyExtractor={(item) => String(item.idTreino)}
          contentContainerStyle={{ padding: 24 }}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum treino criado ainda.</Text>}
          renderItem={({ item }) => (
            <View style={styles.treinoBox}>
              <Text style={styles.treinoTitulo}>{item.nome}</Text>
              <Text style={styles.treinoInfo}>Criado em: {new Date(item.dataCriacao).toLocaleDateString()}</Text>
              
              {item.exercicios.map((ex) => (
                <View key={ex.idTreinoExercicio} style={styles.exercicioCard}>
                  <View style={styles.exHeader}>
                    <Text style={styles.exNome}>{ex.nomeExercicio}</Text>
                    <Text style={styles.exGrupo}>{ex.grupoMuscular}</Text>
                  </View>
                  <View style={styles.statsRow}>
                    <View style={styles.statBox}><Text style={styles.statLabel}>SÉRIES</Text><Text style={styles.statValue}>{ex.series}</Text></View>
                    <View style={styles.statBox}><Text style={styles.statLabel}>REPS</Text><Text style={styles.statValue}>{ex.repeticoes}</Text></View>
                    <View style={styles.statBox}><Text style={styles.statLabel}>CARGA</Text><Text style={styles.statValue}>{ex.cargaKg}kg</Text></View>
                  </View>
                </View>
              ))}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 24, paddingTop: 60, backgroundColor: colors.background },
  headerSubtitle: { color: colors.primary, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 4 },
  headerTitle: { fontSize: 28, color: colors.text, fontWeight: '900' },
  empty: { textAlign: 'center', color: colors.textLight, marginTop: 50 },
  treinoBox: { marginBottom: 30 },
  treinoTitulo: { fontSize: 20, fontWeight: 'bold', color: colors.white, marginBottom: 4 },
  treinoInfo: { fontSize: 12, color: colors.textLight, marginBottom: 15 },
  exercicioCard: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  exHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  exNome: { fontSize: 16, fontWeight: 'bold', color: colors.text, flex: 1 },
  exGrupo: { fontSize: 12, color: colors.primary, fontWeight: 'bold' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.background, borderRadius: 8, padding: 10 },
  statBox: { alignItems: 'center', flex: 1 },
  statLabel: { color: colors.textLight, fontSize: 10, fontWeight: 'bold', marginBottom: 4 },
  statValue: { color: colors.text, fontSize: 16, fontWeight: 'bold' },
});