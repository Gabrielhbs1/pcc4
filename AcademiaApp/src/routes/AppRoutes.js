import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';

import { AuthContext } from '../contexts/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import CadastroScreen from '../screens/CadastroScreen';
import ProfessorDashboardScreen from '../screens/ProfessorDashboardScreen';
import AlunoDashboardScreen from '../screens/AlunoDashboardScreen';
import FichaTreinoScreen from '../screens/FichaTreinoScreen';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator();

export default function AppRoutes() {
  const { signed, user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!signed ? (
          // Rotas Públicas (Não logado)
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
          </>
        ) : user?.tipo === 'professor' ? (
          // Rotas do Professor
          <>
            <Stack.Screen name="ProfessorDashboard" component={ProfessorDashboardScreen} />
            <Stack.Screen name="Cadastro" component={CadastroScreen} />
            <Stack.Screen name="FichaTreino" component={FichaTreinoScreen} />
          </>
        ) : (
          // Rotas do Aluno
          <>
            <Stack.Screen name="AlunoDashboard" component={AlunoDashboardScreen} />
            {/* Aqui entrarão telas de evolução, ficha do aluno, etc */}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}