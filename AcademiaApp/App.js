import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/contexts/AuthContext';
import AppRoutes from './src/routes/AppRoutes';

export default function App() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <AppRoutes />
    </AuthProvider>
  );
}