import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, TextInput, Alert, ScrollView, Modal } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import api from '../services/api';
import { colors } from '../theme/colors';
import { AuthContext } from '../contexts/AuthContext';

const DIAS_SEMANA = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

export default function FichaTreinoScreen({ route, navigation }) {
  const alunoId = route.params?.alunoId || route.params?.idAluno || route.params?.id;
  const nome = route.params?.nome || 'Aluno';
  
  const { user } = useContext(AuthContext);
  const isProfessor = user?.tipo === 'professor';

  const [treinos, setTreinos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [diaSelecionado, setDiaSelecionado] = useState('Segunda');

  const [modalVisible, setModalVisible] = useState(false);
  const [treinoIdAtual, setTreinoIdAtual] = useState(null); 
  const [nomeTreino, setNomeTreino] = useState('');
  
  const [exerciciosBanco, setExerciciosBanco] = useState([]);
  const [exSelecionado, setExSelecionado] = useState('');
  const [series, setSeries] = useState('');
  const [reps, setReps] = useState('');
  const [carga, setCarga] = useState('');
  const [descanso, setDescanso] = useState('60');

  useEffect(() => {
    if (alunoId) {
      loadFicha();
    } else {
      setLoading(false);
    }
    loadExercicios();
  }, [alunoId]);

  async function loadFicha() {
    try {
      setLoading(true);
      const response = await api.get(`/Treinos/GetTreinosPorAluno/${alunoId}`);
      setTreinos(response.data || []);
    } catch (error) {
      console.log("Erro ao buscar ficha", error);
    } finally {
      setLoading(false);
    }
  }

  async function loadExercicios() {
    try {
      const response = await api.get('/Exercicios/GetExercicios');
      setExerciciosBanco(response.data);
    } catch (error) {
      console.log("Erro ao buscar exercícios", error);
    }
  }

  const treinosDoDia = treinos.filter(t => t.nome && t.nome.toLowerCase().includes(diaSelecionado.toLowerCase()));

  async function handleCriarTreino() {
    if (!nomeTreino) return Alert.alert('Aviso', 'Dê um nome ao treino.');
    
    const nomeCompletoTreino = `${diaSelecionado} - ${nomeTreino}`;
    const idProfessor = user?.idProfessor || user?.id || user?.IdProfessor || user?.idUsuario;

    if (!alunoId) {
       return Alert.alert('Erro Crítico', 'O ID do aluno está vazio. Volte e clique na ficha novamente.');
    }

    if (!idProfessor) {
       return Alert.alert('Erro Crítico', 'O ID do professor não foi encontrado no seu login. Refaça o login.');
    }

    try {
      const response = await api.post('/Treinos/CriarTreino', {
        IdAluno: Number(alunoId),
        IdProfessor: Number(idProfessor),
        Nome: nomeCompletoTreino
      });
      setTreinoIdAtual(response.data.idTreino);
      Alert.alert('Sucesso', 'Treino criado! Agora adicione os exercícios.');
      loadFicha();
    } catch (error) {
      console.log("ERRO DO BACKEND:", error.response?.data);
      Alert.alert('Erro', error.response?.data || 'Falha ao criar treino.');
    }
  }

  async function handleAdicionarExercicio() {
    if (!exSelecionado || !series || !reps) {
      return Alert.alert('Aviso', 'Preencha o exercício, séries e repetições.');
    }
    
    try {
      await api.post(`/Treinos/AdicionarExercicio/${treinoIdAtual}`, {
        IdExercicio: Number(exSelecionado),
        Ordem: 1, 
        Series: Number(series),
        Repeticoes: Number(reps),
        CargaKg: Number(carga) || 0,
        DescansoSegundos: Number(descanso) || 60
      });
      Alert.alert('Sucesso', 'Exercício adicionado!');
      setSeries(''); setReps(''); setCarga('');
      loadFicha(); 
    } catch (error) {
      Alert.alert('Erro', 'Falha ao adicionar exercício.');
    }
  }

  function confirmarRemocaoExercicio(idTreino, idTreinoExercicio, nomeExercicio) {
    Alert.alert('Remover Exercício', `Deseja remover "${nomeExercicio}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => handleRemoverExercicio(idTreino, idTreinoExercicio) }
    ]);
  }

  async function handleRemoverExercicio(idTreino, idTreinoExercicio) {
    try {
      await api.delete(`/Treinos/RemoverExercicioDoTreino/${idTreino}/${idTreinoExercicio}`);
      loadFicha();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível remover o exercício.');
    }
  }

  function confirmarRemocaoTreino(idTreino, nomeTreino) {
    Alert.alert('Excluir Treino', `Apagar o treino "${nomeTreino}" inteiro?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => handleRemoverTreino(idTreino) }
    ]);
  }

  async function handleRemoverTreino(idTreino) {
    try {
      await api.delete(`/Treinos/DeletarTreino/${idTreino}`);
      loadFicha();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir o treino.');
    }
  }

  // FUNÇÃO DE VOLTAR CORRIGIDA E À PROVA DE FALHAS
  const handleVoltar = () => {
    // O reset limpa a pilha de navegação e força a ida para a tela principal
    // Isso impede o erro "GO_BACK was not handled" porque não tenta "voltar", ele recomeça a navegação
    navigation.reset({
      index: 0,
      routes: [{ name: isProfessor ? 'ProfessorDashboard' : 'AlunoDashboard' }],
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* Botão de voltar chamando a função segura */}
        <TouchableOpacity onPress={handleVoltar} style={{ marginBottom: 10 }}>
          <Text style={{ color: colors.primary, fontWeight: 'bold' }}>{"< VOLTAR"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerSubtitle}>FICHA DE TREINO</Text>
        <Text style={styles.headerTitle}>{nome}</Text>
      </View>

      <View style={{ height: 50, marginBottom: 10 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 10 }}>
          {DIAS_SEMANA.map((dia) => (
            <TouchableOpacity 
              key={dia} 
              style={[styles.tabDia, diaSelecionado === dia && styles.tabDiaAtivo]}
              onPress={() => setDiaSelecionado(dia)}
            >
              <Text style={[styles.tabDiaText, diaSelecionado === dia && styles.tabDiaTextAtivo]}>{dia}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }}>
          
          {treinosDoDia.length === 0 && <Text style={styles.empty}>Nenhum treino para {diaSelecionado}.</Text>}
          
          {treinosDoDia.map((treino) => (
            <View key={treino.idTreino} style={styles.treinoBox}>
              
              <View style={styles.treinoHeader}>
                <Text style={styles.treinoTitulo}>{treino.nome}</Text>
                
                {isProfessor && (
                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TouchableOpacity onPress={() => { setTreinoIdAtual(treino.idTreino); setModalVisible(true); }}>
                      <Text style={{ fontSize: 20, color: colors.primary, fontWeight: 'bold' }}>+</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => confirmarRemocaoTreino(treino.idTreino, treino.nome)}>
                      <Text style={{ fontSize: 16 }}>🗑️</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
              
              {treino.exercicios && treino.exercicios.map((ex) => (
                <View key={ex.idTreinoExercicio} style={styles.exercicioCard}>
                  <View style={styles.exHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.exNome}>{ex.nomeExercicio}</Text>
                      <Text style={styles.exGrupo}>{ex.grupoMuscular}</Text>
                    </View>
                    
                    {isProfessor && (
                      <TouchableOpacity 
                        onPress={() => confirmarRemocaoExercicio(treino.idTreino, ex.idTreinoExercicio, ex.nomeExercicio)}
                        style={styles.trashIcon}
                      >
                        <Text style={{ fontSize: 16 }}>🗑️</Text>
                      </TouchableOpacity>
                    )}
                  </View>

                  <View style={styles.statsRow}>
                    <View style={styles.statBox}><Text style={styles.statLabel}>SÉRIES</Text><Text style={styles.statValue}>{ex.series}</Text></View>
                    <View style={styles.statBox}><Text style={styles.statLabel}>REPS</Text><Text style={styles.statValue}>{ex.repeticoes}</Text></View>
                    <View style={styles.statBox}><Text style={styles.statLabel}>CARGA</Text><Text style={styles.statValue}>{ex.cargaKg}kg</Text></View>
                  </View>
                </View>
              ))}

              {(!treino.exercicios || treino.exercicios.length === 0) && (
                <Text style={{ color: colors.textLight, fontStyle: 'italic', marginTop: 10 }}>Nenhum exercício adicionado.</Text>
              )}

            </View>
          ))}

          {isProfessor && (
            <TouchableOpacity 
              style={styles.btnNovoTreino} 
              onPress={() => { setTreinoIdAtual(null); setNomeTreino(''); setModalVisible(true); }}
            >
              <Text style={styles.btnNovoTreinoText}>+ CRIAR TREINO PARA {diaSelecionado.toUpperCase()}</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      )}

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{treinoIdAtual ? 'Adicionar Exercício' : `Novo Treino (${diaSelecionado})`}</Text>
            
            {!treinoIdAtual ? (
              <>
                <TextInput style={styles.input} placeholder="Ex: Peito e Tríceps" placeholderTextColor={colors.textLight} value={nomeTreino} onChangeText={setNomeTreino} />
                <TouchableOpacity style={styles.button} onPress={handleCriarTreino}>
                  <Text style={styles.buttonText}>CRIAR TREINO</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <View style={styles.pickerContainer}>
                  <Picker selectedValue={exSelecionado} onValueChange={setExSelecionado} style={styles.picker} dropdownIconColor={colors.primary}>
                    <Picker.Item label="Selecione o exercício..." value="" color={colors.textLight} />
                    {exerciciosBanco.map((ex) => (
                      <Picker.Item key={ex.idExercicio} label={ex.nome} value={ex.idExercicio} color={colors.text} />
                    ))}
                  </Picker>
                </View>

                <View style={styles.row}>
                  <TextInput style={[styles.input, styles.third]} placeholder="Séries" keyboardType="numeric" value={series} onChangeText={setSeries} placeholderTextColor={colors.textLight} />
                  <TextInput style={[styles.input, styles.third]} placeholder="Reps" keyboardType="numeric" value={reps} onChangeText={setReps} placeholderTextColor={colors.textLight} />
                  <TextInput style={[styles.input, styles.third]} placeholder="Carga (kg)" keyboardType="numeric" value={carga} onChangeText={setCarga} placeholderTextColor={colors.textLight} />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleAdicionarExercicio}>
                  <Text style={styles.buttonText}>SALVAR EXERCÍCIO</Text>
                </TouchableOpacity>
              </>
            )}

            <TouchableOpacity style={styles.buttonClose} onPress={() => setModalVisible(false)}>
              <Text style={styles.buttonCloseText}>FECHAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 24, paddingTop: 60, paddingBottom: 10, backgroundColor: colors.background },
  headerSubtitle: { color: colors.primary, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 4 },
  headerTitle: { fontSize: 28, color: colors.text, fontWeight: '900' },
  tabDia: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, justifyContent: 'center' },
  tabDiaAtivo: { backgroundColor: colors.primary, borderColor: colors.primary },
  tabDiaText: { color: colors.textLight, fontWeight: 'bold', fontSize: 14 },
  tabDiaTextAtivo: { color: colors.white },
  empty: { textAlign: 'center', color: colors.textLight, marginTop: 30, fontStyle: 'italic' },
  treinoBox: { backgroundColor: colors.surface, padding: 20, borderRadius: 16, marginBottom: 20, borderWidth: 1, borderColor: colors.border },
  treinoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  treinoTitulo: { fontSize: 18, fontWeight: 'bold', color: colors.primary, flex: 1 },
  exercicioCard: { backgroundColor: colors.background, borderRadius: 12, padding: 16, marginBottom: 10 },
  exHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, alignItems: 'flex-start' },
  exNome: { fontSize: 16, fontWeight: 'bold', color: colors.text },
  exGrupo: { fontSize: 12, color: colors.textLight, marginTop: 2 },
  trashIcon: { padding: 5, marginLeft: 10 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { alignItems: 'center', flex: 1 },
  statLabel: { color: colors.textLight, fontSize: 10, fontWeight: 'bold' },
  statValue: { color: colors.text, fontSize: 16, fontWeight: 'bold' },
  btnNovoTreino: { backgroundColor: colors.primary, padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10, marginBottom: 50 },
  btnNovoTreinoText: { color: colors.white, fontWeight: '900', fontSize: 14, letterSpacing: 1 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: colors.surface, padding: 24, borderRadius: 20, borderWidth: 1, borderColor: colors.border },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: 20 },
  input: { backgroundColor: colors.background, color: colors.text, borderRadius: 12, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  pickerContainer: { backgroundColor: colors.background, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  picker: { color: colors.text, backgroundColor: colors.background, height: 50 },
  row: { flexDirection: 'row', gap: 10 },
  third: { flex: 1 },
  button: { backgroundColor: colors.primary, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  buttonText: { color: colors.white, fontWeight: 'bold', fontSize: 14 },
  buttonClose: { padding: 16, alignItems: 'center', marginTop: 5 },
  buttonCloseText: { color: colors.textLight, fontWeight: 'bold', fontSize: 14 },
});