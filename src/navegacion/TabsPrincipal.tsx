import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import InicioScreen from '../pantallas/InicioScreen';
import MisEncuentrosScreen from '../pantallas/MisEncuentrosScreen';
import PerfilScreen from '../pantallas/PerfilScreen';
import AdminScreen from '../pantallas/AdminScreen';
import EncuentrosStack from './EncuentrosStack';

import { RootTabParamList } from '../tipos/tipos';
import { useApp } from '../contexto/AppContext';

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function TabsPrincipal() {
  const { usuarioActual } = useApp();
  const esAdmin = usuarioActual?.rol === 'admin';

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#6b7280',
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';

          if (route.name === 'Inicio') {
            iconName = focused ? 'home' : 'home-outline';
          }

          if (route.name === 'Encuentros') {
            iconName = focused ? 'people' : 'people-outline';
          }

          if (route.name === 'MisEncuentros') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          }

          if (route.name === 'Admin') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          if (route.name === 'Perfil') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Inicio" component={InicioScreen} />

      <Tab.Screen
        name="Encuentros"
        component={EncuentrosStack}
        options={{ tabBarLabel: 'Encuentros' }}
      />

      {!esAdmin && (
        <Tab.Screen
          name="MisEncuentros"
          component={MisEncuentrosScreen}
          options={{ tabBarLabel: 'Mis clases' }}
        />
      )}

      {esAdmin && (
        <Tab.Screen
          name="Admin"
          component={AdminScreen}
          options={{ tabBarLabel: 'Admin' }}
        />
      )}

      <Tab.Screen name="Perfil" component={PerfilScreen} />
    </Tab.Navigator>
  );
}