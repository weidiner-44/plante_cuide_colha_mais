import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importação das telas
import Buscador from './src/screens/Buscador';
import ChatAgronomo from './src/screens/ChatAgronomo';
import ConfiguracaoCultivo from './src/screens/ConfiguracaoCultivo';
import CicloAtivo from './src/screens/CicloAtivo'; // 1. Importe a tela aqui

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Buscador"
        screenOptions={{
          headerStyle: { backgroundColor: '#15803D' },
          headerTintColor: '#FFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen 
          name="Buscador" 
          component={Buscador} 
          options={{ title: 'Plante, Cuide e Colha' }} 
        />
        <Stack.Screen 
          name="ConfiguracaoCultivo" 
          component={ConfiguracaoCultivo} 
          options={{ title: 'Configurar Cultivo' }} 
        />
        <Stack.Screen 
          name="ChatAgronomo" 
          component={ChatAgronomo} 
          options={{ title: 'Agrônomo IA' }} 
        />
        {/* 2. Adicione a rota abaixo: */}
        <Stack.Screen 
          name="CicloAtivo" 
          component={CicloAtivo} 
          options={{ title: 'Acompanhamento do Cultivo' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}