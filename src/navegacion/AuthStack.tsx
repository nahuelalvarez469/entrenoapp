import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../pantallas/LoginScreen';
import RegistroScreen from '../pantallas/RegistroScreen';

import { AuthStackParamList } from '../tipos/tipos';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2563eb',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: 'Iniciar sesión' }}
      />

      <Stack.Screen
        name="Registro"
        component={RegistroScreen}
        options={{ title: 'Registro' }}
      />
    </Stack.Navigator>
  );
}