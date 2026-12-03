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
import EvolucaoScreen from '../screens/EvolucaoScreen';
import CriarTreinoScreen from '../screens/CriarTreinoScreen'; // TEM QUE ESTAR AQUI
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
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : user?.tipo === 'professor' ? (
          <>
            <Stack.Screen name="ProfessorDashboard" component={ProfessorDashboardScreen} />
            <Stack.Screen name="Cadastro" component={CadastroScreen} />
            <Stack.Screen name="FichaTreino" component={FichaTreinoScreen} />
            <Stack.Screen name="Evolucao" component={EvolucaoScreen} />
            {/* ESSA LINHA É A CHAVE DE TUDO */}
            <Stack.Screen name="CriarTreino" component={CriarTreinoScreen} /> 
          </>
        ) : (
          <>
            <Stack.Screen name="AlunoDashboard" component={AlunoDashboardScreen} />
            <Stack.Screen name="FichaTreino" component={FichaTreinoScreen} />
            <Stack.Screen name="Evolucao" component={EvolucaoScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}