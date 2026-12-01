import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import api from '../services/api';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleCadastro() {
    if (!nome || !email || !senha) return alert('Preencha todos os campos');
    
    setLoading(true);
    try {
      await api.post('/alunos', { nome, email, senha });
      alert('Aluno cadastrado com sucesso!');
      navigation.goBack();
    } catch (error) {
      alert('Erro ao cadastrar aluno');
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Novo Aluno</Text>

        <Input label="Nome Completo" placeholder="Nome do aluno" value={nome} onChangeText={setNome} />
        <Input label="Email" placeholder="email@aluno.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
        <Input label="Senha Inicial" placeholder="Senha para acessar" secureTextEntry value={senha} onChangeText={setSenha} />

        <Button title="Cadastrar Aluno" onPress={handleCadastro} loading={loading} />
        <Button title="Cancelar" variant="secondary" onPress={() => navigation.goBack()} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center' },
  content: { padding: 30 },
  title: { fontSize: 26, fontWeight: 'bold', color: colors.text, textAlign: 'center', marginBottom: 30 },
});