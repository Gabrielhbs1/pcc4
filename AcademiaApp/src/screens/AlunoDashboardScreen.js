import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import api from '../services/api';
import { colors } from '../theme/colors';

export default function AlunoDashboardScreen({ navigation }) {
  const { user, signOut } = useContext(AuthContext);
  const [treinoHoje, setTreinoHoje] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTreino() {
      try {
        // Rota hipotética: busca o treino do dia atual para o aluno logado
        const response = await api.get('/alunos/me/ficha');
        setTreinoHoje(response.data);
      } catch (error) {
        console.log('Erro ao buscar treino', error);
      } finally {
        setLoading(false);
      }
    }
    loadTreino();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>Bem-vindo de volta,</Text>
          <Text style={styles.headerTitle}>{user?.nome || 'Aluno'} 💪</Text>
        </View>
        <TouchableOpacity onPress={signOut} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Card do Treino de Hoje */}
        <Text style={styles.sectionTitle}>Seu treino de hoje</Text>
        <View style={styles.treinoCard}>
          {loading ? (
            <ActivityIndicator color={colors.primary} size="large" />
          ) : treinoHoje ? (
            <>
              <Text style={styles.treinoTitulo}>{treinoHoje.nome_treino || 'Treino do Dia'}</Text>
              <Text style={styles.treinoInfo}>{treinoHoje.exercicios?.length || 0} exercícios programados</Text>
              <TouchableOpacity 
                style={styles.buttonPrimary}
                onPress={() => navigation.navigate('FichaAluno')}
              >
                <Text style={styles.buttonPrimaryText}>Iniciar Treino</Text>
              </TouchableOpacity>
            </>
          ) : (
            <Text style={styles.emptyText}>Nenhum treino agendado para hoje. Descanso! 😴</Text>
          )}
        </View>

        {/* Atalhos Rápidos */}
        <Text style={styles.sectionTitle}>Acesso Rápido</Text>
        <View style={styles.grid}>
          <TouchableOpacity style={styles.shortcutCard} onPress={() => navigation.navigate('FichaAluno')}>
            <Text style={styles.shortcutIcon}>📋</Text>
            <Text style={styles.shortcutText}>Minha Ficha</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shortcutCard} onPress={() => navigation.navigate('Evolucao')}>
            <Text style={styles.shortcutIcon}>📈</Text>
            <Text style={styles.shortcutText}>Evolução</Text>
          </TouchableOpacity>
        </View>

        {/* Card de Motivação */}
        <View style={styles.motivacaoCard}>
          <Text style={styles.motivacaoText}>"A disciplina é a ponte entre metas e realizações."</Text>
        </View>
      </ScrollView>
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
    paddingTop: 50,
    backgroundColor: colors.secondary,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerSubtitle: { color: '#A8DADC', fontSize: 14 },
  headerTitle: { color: colors.white, fontSize: 24, fontWeight: 'bold' },
  logoutButton: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20 },
  logoutText: { color: colors.white, fontWeight: 'bold' },
  content: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: colors.text, marginBottom: 15, marginTop: 10 },
  treinoCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    alignItems: 'center',
    marginBottom: 20,
    minHeight: 150,
    justifyContent: 'center'
  },
  treinoTitulo: { fontSize: 22, fontWeight: 'bold', color: colors.primary, marginBottom: 5 },
  treinoInfo: { fontSize: 14, color: colors.textLight, marginBottom: 20 },
  buttonPrimary: { backgroundColor: colors.primary, paddingVertical: 12, paddingHorizontal: 30, borderRadius: 25, width: '100%', alignItems: 'center' },
  buttonPrimaryText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
  emptyText: { color: colors.textLight, fontSize: 16, textAlign: 'center' },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  shortcutCard: {
    backgroundColor: colors.white,
    width: '48%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 2,
  },
  shortcutIcon: { fontSize: 30, marginBottom: 10 },
  shortcutText: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  motivacaoCard: { backgroundColor: '#E0F2F1', padding: 20, borderRadius: 15, marginTop: 10 },
  motivacaoText: { color: colors.success, fontStyle: 'italic', textAlign: 'center', fontWeight: '500' },
});