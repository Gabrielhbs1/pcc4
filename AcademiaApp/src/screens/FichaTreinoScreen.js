import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Modal, TextInput } from 'react-native';
import api from '../services/api';
import { colors } from '../theme/colors';

export default function FichaTreinoScreen({ route }) {
  const { alunoId, nome, idTreino } = route.params; 
  const [exercicios, setExercicios] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  
  const [exercicioId, setExercicioId] = useState('');
  const [series, setSeries] = useState('');
  const [repeticoes, setRepeticoes] = useState('');
  const [carga, setCarga] = useState('');

  useEffect(() => { loadFicha(); }, []);

  async function loadFicha() {
    try {
      const response = await api.get(`/treinos/${idTreino}/exercicios`);
      setExercicios(response.data);
    } catch (error) { alert('Erro ao carregar a ficha.'); }
  }

  async function adicionarExercicio() {
    if (!exercicioId || !series || !repeticoes) return alert('Preencha os campos obrigatórios.');
    try {
      await api.post(`/treinos/${idTreino}/exercicios`, {
        IdExercicio: exercicioId, Series: parseInt(series), Repeticoes: repeticoes, CargaKg: parseFloat(carga) || 0, Ordem: exercicios.length + 1
      });
      alert('Exercício adicionado!');
      setModalVisible(false);
      loadFicha();
    } catch (error) { alert('Erro ao adicionar exercício.'); }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>FICHA DE TREINO</Text>
        <Text style={styles.headerTitle}>{nome}</Text>
      </View>

      <FlatList
        data={exercicios}
        keyExtractor={(item) => String(item.IdTreinoExercicio)}
        contentContainerStyle={{ padding: 24 }}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum exercício adicionado.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.exercicioNome}>{item.Nome}</Text>
              <View style={styles.badge}><Text style={styles.badgeText}>{item.GrupoMuscular}</Text></View>
            </View>
            <View style={styles.statsRow}>
              <View style={styles.statBox}><Text style={styles.statLabel}>SÉRIES</Text><Text style={styles.statValue}>{item.Series}</Text></View>
              <View style={styles.statBox}><Text style={styles.statLabel}>REPS</Text><Text style={styles.statValue}>{item.Repeticoes}</Text></View>
              <View style={styles.statBox}><Text style={styles.statLabel}>CARGA</Text><Text style={styles.statValue}>{item.CargaKg}kg</Text></View>
            </View>
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="fade" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Novo Exercício</Text>
            <TextInput style={styles.input} placeholder="ID do Exercício" placeholderTextColor={colors.textLight} keyboardType="numeric" value={exercicioId} onChangeText={setExercicioId} />
            <TextInput style={styles.input} placeholder="Séries" placeholderTextColor={colors.textLight} keyboardType="numeric" value={series} onChangeText={setSeries} />
            <TextInput style={styles.input} placeholder="Repetições" placeholderTextColor={colors.textLight} value={repeticoes} onChangeText={setRepeticoes} />
            <TextInput style={styles.input} placeholder="Carga Kg" placeholderTextColor={colors.textLight} keyboardType="numeric" value={carga} onChangeText={setCarga} />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.btn, styles.btnCancel]} onPress={() => setModalVisible(false)}><Text style={styles.btnText}>CANCELAR</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.btnSave]} onPress={adicionarExercicio}><Text style={styles.btnText}>SALVAR</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 24, paddingTop: 60, backgroundColor: colors.background },
  headerSubtitle: { color: colors.primary, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 4 },
  headerTitle: { fontSize: 28, color: colors.text, fontWeight: '900' },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  exercicioNome: { fontSize: 18, fontWeight: 'bold', color: colors.text, flex: 1 },
  badge: { backgroundColor: 'rgba(255, 77, 77, 0.1)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { color: colors.primary, fontWeight: 'bold', fontSize: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.background, borderRadius: 12, padding: 12 },
  statBox: { alignItems: 'center', flex: 1 },
  statLabel: { color: colors.textLight, fontSize: 10, fontWeight: 'bold', letterSpacing: 1, marginBottom: 4 },
  statValue: { color: colors.text, fontSize: 16, fontWeight: 'bold' },
  empty: { textAlign: 'center', color: colors.textLight, marginTop: 50 },
  fab: { position: 'absolute', right: 24, bottom: 24, backgroundColor: colors.primary, width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', elevation: 8, shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 8 },
  fabText: { color: colors.white, fontSize: 32, fontWeight: 'bold', marginBottom: 4 },
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.8)', padding: 20 },
  modalContent: { backgroundColor: colors.surface, borderRadius: 20, padding: 24, borderWidth: 1, borderColor: colors.border },
  modalTitle: { fontSize: 22, fontWeight: '900', color: colors.text, marginBottom: 20 },
  input: { backgroundColor: colors.background, borderRadius: 12, padding: 16, marginBottom: 12, color: colors.text, borderWidth: 1, borderColor: colors.border },
  modalButtons: { flexDirection: 'row', gap: 10, marginTop: 10 },
  btn: { flex: 1, padding: 16, borderRadius: 12, alignItems: 'center' },
  btnCancel: { backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border },
  btnSave: { backgroundColor: colors.primary },
  btnText: { color: colors.text, fontWeight: '900', letterSpacing: 1, fontSize: 14 }
});