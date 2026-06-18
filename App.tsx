import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { AppProvider, useApp } from './src/contexto/AppContext';
import AuthStack from './src/navegacion/AuthStack';
import TabsPrincipal from './src/navegacion/TabsPrincipal';

function AppContenido() {
  const { usuarioActual } = useApp();

  return (
    <NavigationContainer>
      {usuarioActual ? <TabsPrincipal /> : <AuthStack />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContenido />
    </AppProvider>
  );
}