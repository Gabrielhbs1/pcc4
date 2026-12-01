import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useContext(AuthContext);

  async function handleLogin() {
    if (!email || !senha) return alert('Preencha todos os campos');
    
    setLoading(true);
    const res = await signIn(email, senha);
    setLoading(false);
    
    if (!res.success) alert(res.message);
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        <Text style={styles.title}>🏋️ AcademiaApp</Text>
        <Text style={styles.subtitle}>Gerencie seus treinos</Text>

        <Input 
          label="Email" 
          placeholder="seu@email.com" 
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <Input 
          label="Senha" 
          placeholder="********" 
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <Button title="Entrar" onPress={handleLogin} loading={loading} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center' },
  content: { padding: 30 },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.primary, textAlign: 'center', marginBottom: 10 },
  subtitle: { fontSize: 16, color: colors.textLight, textAlign: 'center', marginBottom: 40 },
});