import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import EncuentrosScreen from '../pantallas/EncuentrosScreen';
import FormEncuentroScreen from '../pantallas/FormEncuentroScreen';
import DetalleEncuentroScreen from '../pantallas/DetalleEncuentroScreen';

import { EncuentrosStackParamList } from '../tipos/tipos';

const Stack = createNativeStackNavigator<EncuentrosStackParamList>();

export default function EncuentrosStack() {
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
        name="ListaEncuentros"
        component={EncuentrosScreen}
        options={{ title: 'Encuentros' }}
      />

      <Stack.Screen
        name="FormEncuentro"
        component={FormEncuentroScreen}
        options={{ title: 'Formulario' }}
      />

      <Stack.Screen
        name="DetalleEncuentro"
        component={DetalleEncuentroScreen}
        options={{ title: 'Detalle' }}
      />
    </Stack.Navigator>
  );
}