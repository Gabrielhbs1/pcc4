import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import api from '../services/api';
import { colors } from '../theme/colors';
import { AuthContext } from '../contexts/AuthContext';
import CardAluno from '../components/CardAluno'; // Importando o componente

export default function ProfessorDashboardScreen({ navigation }) {
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { signOut } = useContext(AuthContext);

  useEffect(() => {
    loadAlunos();
  }, []);

  async function loadAlunos() {
    try {
      const response = await api.get('/alunos');
      setAlunos(response.data);
    } catch (error) {
      alert('Erro ao carregar alunos');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meus Alunos</Text>
        <TouchableOpacity onPress={signOut}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={alunos}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ padding: 20 }}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum aluno cadastrado.</Text>}
          renderItem={({ item }) => (
            <CardAluno 
              aluno={item} 
              onVerFicha={() => navigation.navigate('FichaTreino', { alunoId: item.id, nome: item.nome })}
              onVerEvolucao={() => navigation.navigate('Evolucao', { alunoId: item.id, nome: item.nome })}
            />
          )}
        />
      )}

      {/* Botão Flutuante para Cadastrar Novo Aluno */}
      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50, // Ajuste para não bater na câmera do celular
    backgroundColor: colors.secondary,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  headerTitle: { fontSize: 24, color: colors.white, fontWeight: 'bold' },
  logoutText: { color: colors.white, fontSize: 14, fontWeight: 'bold' },
  empty: { textAlign: 'center', color: colors.textLight, marginTop: 50 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: colors.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  fabText: { color: colors.white, fontSize: 30, fontWeight: 'bold' },
});