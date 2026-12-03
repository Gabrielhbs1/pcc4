import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import api from '../services/api';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [objetivo, setObjetivo] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleCadastro() {
    if (!nome || !email || !senha) return Alert.alert('Aviso', 'Preencha Nome, Email e Senha');
    
    setLoading(true);
    try {
      await api.post('/Alunos/RegistrarAluno', { 
        Nome: nome, 
        Email: email, 
        Senha: senha,
        Objetivo: objetivo || 'Não informado',
        ObservacoesMedicas: ''
      });
      
      Alert.alert('Sucesso', 'Aluno cadastrado!');
      navigation.goBack();
    } catch (error) {
  console.log('ERRO COMPLETO:', error);
  console.log('STATUS:', error.response?.status);
  console.log('RESPOSTA DO C#:', error.response?.data);
  console.log('MENSAGEM:', error.message);

  Alert.alert(
    'Erro ao cadastrar',
    JSON.stringify(error.response?.data || error.message)
  );
}
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Novo Aluno</Text>
        <Input label="Nome Completo" placeholder="Nome do aluno" value={nome} onChangeText={setNome} />
        <Input label="Email" placeholder="email@aluno.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
        <Input label="Senha Inicial" placeholder="Senha para acessar" secureTextEntry value={senha} onChangeText={setSenha} />
        <Input label="Objetivo" placeholder="Ex: Hipertrofia" value={objetivo} onChangeText={setObjetivo} />
        <Button title="Cadastrar Aluno" onPress={handleCadastro} loading={loading} />
        <Button title="Cancelar" variant="secondary" onPress={() => navigation.goBack()} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 30, flexGrow: 1, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '900', color: colors.text, textAlign: 'center', marginBottom: 30 },
});