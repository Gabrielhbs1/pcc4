import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import api from '../services/api';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useContext(AuthContext);

  async function handleLogin() {
    if (!email || !senha) return Alert.alert('Aviso', 'Preencha todos os campos');
    
    setLoading(true);
    try {
      // Como o backend não tem rota de login, vamos buscar nas listas
      const [resProf, resAluno] = await Promise.all([
        api.get('/Professor/GetProfessores'),
        api.get('/Alunos/GetAlunos')
      ]);

      const professor = resProf.data.find(p => p.email === email);
      const aluno = resAluno.data.find(a => a.email === email);

      if (professor) {
        await signIn({ id: professor.idProfessor, nome: professor.nome, tipo: 'professor', email: professor.email });
      } else if (aluno) {
        await signIn({ id: aluno.idAluno, nome: aluno.nome, tipo: 'aluno', email: aluno.email });
      } else {
        Alert.alert('Erro', 'Usuário não encontrado no sistema.');
      }
    } catch (error) {
      Alert.alert('Erro de Conexão', 'O servidor C# está rodando? Verifique o IP no api.js');
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoIcon}>🏋️‍♂️</Text>
          <Text style={styles.title}>ACADEMIA<Text style={{ color: colors.primary }}>PRO</Text></Text>
          <Text style={styles.subtitle}>Eleve seu nível.</Text>
        </View>

        <View style={styles.form}>
          <Input label="Email" placeholder="seu@email.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
          <Input label="Senha" placeholder="********" secureTextEntry value={senha} onChangeText={setSenha} />
          <Button title="Acessar Painel" onPress={handleLogin} loading={loading} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center' },
  content: { padding: 30 },
  logoContainer: { alignItems: 'center', marginBottom: 50 },
  logoIcon: { fontSize: 60, marginBottom: 10 },
  title: { fontSize: 32, fontWeight: '900', color: colors.white, letterSpacing: 2 },
  subtitle: { fontSize: 16, color: colors.textLight, marginTop: 5, letterSpacing: 1 },
  form: { marginTop: 20 },
});