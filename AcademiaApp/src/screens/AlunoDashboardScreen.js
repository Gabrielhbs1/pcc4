import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import { colors } from '../theme/colors';

export default function AlunoDashboardScreen({ navigation }) {
  const { user, signOut } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>BEM-VINDO DE VOLTA</Text>
          <Text style={styles.headerTitle}>{user?.nome || 'Aluno'} 💪</Text>
        </View>
        <TouchableOpacity onPress={signOut} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>SAIR</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>TREINO DE HOJE</Text>
        
        <View style={styles.treinoCard}>
          <Text style={styles.treinoTitulo}>Hipertrofia - Peito e Tríceps</Text>
          <Text style={styles.treinoInfo}>8 exercícios • 45 min</Text>
          <TouchableOpacity style={styles.buttonPrimary}>
            <Text style={styles.buttonPrimaryText}>INICIAR TREINO</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>ACESSO RÁPIDO</Text>
        
        <View style={styles.grid}>
          {/* Corrigido de 'FichaAluno' para 'FichaTreino' e passando o ID do usuário logado */}
          <TouchableOpacity 
            style={styles.shortcutCard} 
            onPress={() => navigation.navigate('FichaTreino', { alunoId: user?.idAluno || user?.id, nome: user?.nome })}
          >
            <Text style={styles.shortcutIcon}>📋</Text>
            <Text style={styles.shortcutText}>MINHA FICHA</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.shortcutCard} 
            onPress={() => navigation.navigate('Evolucao', { alunoId: user?.idAluno || user?.id, nome: user?.nome })}
          >
            <Text style={styles.shortcutIcon}>📈</Text>
            <Text style={styles.shortcutText}>EVOLUÇÃO</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  content: { padding: 24 },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: colors.textLight, letterSpacing: 1, marginBottom: 16, marginTop: 10 },
  treinoCard: { backgroundColor: colors.primary, padding: 24, borderRadius: 20, marginBottom: 30, elevation: 8, shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10 },
  treinoTitulo: { fontSize: 22, fontWeight: 'bold', color: colors.white, marginBottom: 8 },
  treinoInfo: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 24, fontWeight: '500' },
  buttonPrimary: { backgroundColor: colors.white, paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  buttonPrimaryText: { color: colors.primary, fontWeight: '900', fontSize: 16, letterSpacing: 1 },
  grid: { flexDirection: 'row', gap: 15 },
  shortcutCard: { flex: 1, backgroundColor: colors.surface, padding: 24, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  shortcutIcon: { fontSize: 32, marginBottom: 12 },
  shortcutText: { fontSize: 12, fontWeight: 'bold', color: colors.text, letterSpacing: 1 },
});