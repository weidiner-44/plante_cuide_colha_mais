// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Buscador from './src/screens/Buscador';
import ConfiguracaoCultivo from './src/screens/ConfiguracaoCultivo';
import CicloAtivo from './src/screens/CicloAtivo';
import ChatAgronomo from './src/screens/ChatAgronomo';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Buscador">
        <Stack.Screen name="Buscador" component={Buscador} options={{ title: 'Plante Cuide Colha Mais' }} />
        <Stack.Screen name="ConfiguracaoCultivo" component={ConfiguracaoCultivo} options={{ title: 'Configuração do Cultivo' }} />
        <Stack.Screen name="CicloAtivo" component={CicloAtivo} options={{ title: 'Passo a Passo do Cultivo' }} />
        <Stack.Screen name="ChatAgronomo" component={ChatAgronomo} options={{ title: 'Agrônomo Virtual' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}