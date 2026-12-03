import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import api from '../services/api';
import { colors } from '../theme/colors';

export default function EvolucaoScreen({ route, navigation }) {
  const { user } = useContext(AuthContext);
  
  // Pega o ID do aluno (se veio do professor) ou usa o ID do próprio aluno logado
  const alunoId = route.params?.alunoId || user?.idAluno || user?.id;
  const nomeAluno = route.params?.nome || user?.nome || 'Aluno';

  const [evolucao, setEvolucao] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEvolucao() {
      try {
        // ATENÇÃO: Ajuste a rota abaixo para a rota real do seu EvolucaoController.cs
        // Segui o padrão do seu projeto: /Evolucoes/GetEvolucaoPorAluno/{id}
        const response = await api.get(`/Evolucoes/GetEvolucaoPorAluno/${alunoId}`);
        
        console.log('DADOS DA EVOLUÇÃO RECEBIDOS:', response.data);
        setEvolucao(Array.isArray(response.data) ? response.data : []);
      } catch (error) { 
        console.log('ERRO AO BUSCAR EVOLUÇÃO:', error.response?.data || error.message); 
      } finally { 
        setLoading(false); 
      }
    }
    loadEvolucao();
  }, [alunoId]);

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
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 10 }}>
          <Text style={{ color: colors.primary, fontWeight: 'bold' }}>{"< VOLTAR"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerSubtitle}>PROGRESSO</Text>
        <Text style={styles.headerTitle}>Evolução: {nomeAluno}</Text>
      </View>

      <FlatList
        data={evolucao}
        keyExtractor={(item, index) => String(item.id || item.idEvolucao || index)}
        contentContainerStyle={{ padding: 24 }}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum registro encontrado.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              {/* O C# geralmente devolve em PascalCase (DataAvaliacao), então tentamos as duas formas */}
              <Text style={styles.data}>
                {item.dataAvaliacao ? new Date(item.dataAvaliacao).toLocaleDateString('pt-BR') : (item.data_avaliacao || 'Data não informada')}
              </Text>
              <Text style={styles.autor}>Prof. {item.professorNome || item.professor_nome || ''}</Text>
            </View>
            
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>PESO</Text>
                <Text style={styles.statValue}>
                  {item.peso || item.Peso || 0} <Text style={styles.statUnit}>kg</Text>
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>GORDURA</Text>
                <Text style={styles.statValue}>
                  {item.gordura || item.Gordura || 0} <Text style={styles.statUnit}>%</Text>
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  header: { padding: 24, paddingTop: 60, backgroundColor: colors.background },
  headerSubtitle: { color: colors.success, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 4 },
  headerTitle: { fontSize: 28, color: colors.text, fontWeight: '900' },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  data: { color: colors.text, fontSize: 16, fontWeight: 'bold' },
  autor: { color: colors.textLight, fontSize: 12 },
  statsRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background, borderRadius: 12, padding: 16 },
  statBox: { flex: 1, alignItems: 'center' },
  statLabel: { color: colors.textLight, fontSize: 10, fontWeight: 'bold', letterSpacing: 1, marginBottom: 4 },
  statValue: { color: colors.text, fontSize: 24, fontWeight: '900' },
  statUnit: { fontSize: 14, color: colors.textLight },
  divider: { width: 1, height: 30, backgroundColor: colors.border },
  empty: { textAlign: 'center', color: colors.textLight, marginTop: 50 },
});