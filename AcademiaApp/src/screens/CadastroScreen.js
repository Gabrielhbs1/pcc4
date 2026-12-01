import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import api from '../services/api';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [objetivo, setObjetivo] = useState(''); // Campo extra do seu banco
  const [loading, setLoading] = useState(false);

  async function handleCadastro() {
    if (!nome || !email || !senha) return alert('Preencha Nome, Email e Senha');
    
    setLoading(true);
    try {
      // Enviando com os nomes exatos das colunas do seu banco de dados
      await api.post('/alunos', { 
        Nome: nome, 
        Email: email, 
        Senha: senha,
        Objetivo: objetivo || 'Não informado',
        Ativo: 1
      });
      
      alert('Aluno cadastrado com sucesso!');
      navigation.goBack();
    } catch (error) {
      alert('Erro ao cadastrar aluno. Verifique se o servidor está rodando.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Novo Aluno</Text>

        <Input label="Nome Completo" placeholder="Nome do aluno" value={nome} onChangeText={setNome} />
        <Input label="Email" placeholder="email@aluno.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
        <Input label="Senha Inicial" placeholder="Senha para acessar" secureTextEntry value={senha} onChangeText={setSenha} />
        
        {/* Campo adicionado para bater com o banco */}
        <Input label="Objetivo (Ex: Hipertrofia)" placeholder="Qual o foco do aluno?" value={objetivo} onChangeText={setObjetivo} />

        <Button title="Cadastrar Aluno" onPress={handleCadastro} loading={loading} />
        <Button title="Cancelar" variant="secondary" onPress={() => navigation.goBack()} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 30, flexGrow: 1, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', color: colors.text, textAlign: 'center', marginBottom: 30 },
});