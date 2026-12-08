import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useContext(AuthContext);

  async function handleLogin() {
    setLoading(true);
    try {
      // Simulando a entrada de um Professor
      await signIn({
        id: 1,
        nome: 'Professor Demonstração',
        tipo: 'professor', // Isso garante que o AppRoutes mande pro painel do professor
        email: 'professor@evolve.com'
      });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível acessar o painel.');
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