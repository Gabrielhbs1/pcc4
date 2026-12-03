import React, { useState, useCallback, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import api from '../services/api';
import { colors } from '../theme/colors';
import { AuthContext } from '../contexts/AuthContext';
import CardAluno from '../components/CardAluno';

export default function ProfessorDashboardScreen({ navigation }) {
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, signOut } = useContext(AuthContext);

  useFocusEffect(
    useCallback(() => {
      loadAlunos();
    }, [])
  );

  async function loadAlunos() {
    setLoading(true);
    try {
      const response = await api.get('/Alunos/GetAlunos');
      setAlunos(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      Alert.alert('Erro de conexão', 'Verifique o backend e o IP da API.');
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
          keyExtractor={(item) => String(item.idAluno || item.id)}
          contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum aluno cadastrado.</Text>}
          renderItem={({ item }) => (
            <View>
              <CardAluno 
                aluno={item} 
                onVerFicha={() => navigation.navigate('FichaTreino', { alunoId: item.idAluno || item.id, nome: item.nome })} 
                onVerEvolucao={() => navigation.navigate('Evolucao', { alunoId: item.idAluno || item.id, nome: item.nome })} 
              />
            </View>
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