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
     async function handleLogin() {
    if (!email || !senha) return alert('Preencha todos os campos');
    
    setLoading(true);

    // SIMULAÇÃO PARA ENTRAR NO APP SEM O SERVIDOR:
    setTimeout(async () => {
      // Pega o AuthContext para forçar o estado
      const { signIn } = useContext(AuthContext); 
      
      // Simula a resposta do servidor
      await new Promise(resolve => setTimeout(resolve, 500)); 

      // Aqui a gente "engana" o app chamando o signIn do backend falso
      // Como o AuthContext está configurado, ele vai tentar salvar no AsyncStorage.
      // Mas para não dar erro, vamos forçar a navegação no AuthProvider.
      
      // O JEITO MAIS FÁCIL: Modificar o AuthContext direto.
      setLoading(false);
      alert('Simulação: Login efetuado! Vá no AuthContext.js e force o user.');
    }, 1000);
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