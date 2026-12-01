import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import api from '../services/api';
import { colors } from '../theme/colors';
import { AuthContext } from '../contexts/AuthContext';
import CardAluno from '../components/CardAluno';

export default function ProfessorDashboardScreen({ navigation }) {
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, signOut } = useContext(AuthContext);

  useEffect(() => {
    loadAlunos();
  }, []);

  async function loadAlunos() {
    try {
      const response = await api.get('/alunos');
      setAlunos(response.data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os alunos.');
    } finally {
      setLoading(false);
    }
  }

  async function abrirFicha(aluno) {
    try {
      setLoading(true);
      const response = await api.post('/treinos/buscar-ou-criar', {
        IdAluno: aluno.IdAluno, IdProfessor: user.id, Nome: `Treino - ${aluno.Nome}`
      });
      navigation.navigate('FichaTreino', { alunoId: aluno.IdAluno, nome: aluno.Nome, idTreino: response.data.IdTreino });
    } catch (error) {
      Alert.alert('Erro', 'Erro ao buscar a ficha.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>ÁREA DO PROFESSOR</Text>
          <Text style={styles.headerTitle}>Meus Alunos</Text>
        </View>
        <TouchableOpacity onPress={signOut} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>SAIR</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={alunos}
          keyExtractor={(item) => String(item.IdAluno)}
          contentContainerStyle={{ padding: 20 }}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum aluno cadastrado.</Text>}
          renderItem={({ item }) => (
            <CardAluno aluno={item} onVerFicha={() => abrirFicha(item)} onVerEvolucao={() => navigation.navigate('Evolucao', { alunoId: item.IdAluno, nome: item.Nome })} />
          )}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Cadastro')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24, paddingTop: 60, backgroundColor: colors.background },
  headerSubtitle: { color: colors.primary, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 4 },
  headerTitle: { fontSize: 28, color: colors.text, fontWeight: '900' },
  logoutBtn: { backgroundColor: colors.surface, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: colors.border },
  logoutText: { color: colors.textLight, fontSize: 12, fontWeight: 'bold' },
  empty: { textAlign: 'center', color: colors.textLight, marginTop: 50 },
  fab: { position: 'absolute', right: 24, bottom: 24, backgroundColor: colors.primary, width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', elevation: 8, shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 8 },
  fabText: { color: colors.white, fontSize: 32, fontWeight: 'bold', marginBottom: 4 },
});