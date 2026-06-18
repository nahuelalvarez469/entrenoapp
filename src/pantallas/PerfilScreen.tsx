import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useApp } from '../contexto/AppContext';

export default function PerfilScreen() {
  const { usuarioActual, encuentros, cerrarSesion } = useApp();

  const encuentrosCreados = encuentros.filter(
    (encuentro) => encuentro.creadorId === usuarioActual?.id
  ).length;

  const encuentrosAnotado = encuentros.filter((encuentro) =>
    usuarioActual
      ? encuentro.anotadosIds.includes(usuarioActual.id)
      : false
  ).length;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Perfil</Text>

      <View style={styles.card}>
        <Text style={styles.nombre}>{usuarioActual?.nombre}</Text>
        <Text style={styles.texto}>Email: {usuarioActual?.email}</Text>
        <Text style={styles.texto}>Zona: {usuarioActual?.zona}</Text>
        <Text style={styles.texto}>Nivel: {usuarioActual?.nivel}</Text>
      </View>

      <View style={styles.resumen}>
        <View style={styles.caja}>
          <Text style={styles.numero}>{encuentrosAnotado}</Text>
          <Text style={styles.cajaTexto}>Anotado</Text>
        </View>

        <View style={styles.caja}>
          <Text style={styles.numero}>{encuentrosCreados}</Text>
          <Text style={styles.cajaTexto}>Creados</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.botonCerrar} onPress={cerrarSesion}>
        <Text style={styles.botonTexto}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fef3c7',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#92400e',
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
  },
  nombre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  texto: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 6,
  },
  resumen: {
    flexDirection: 'row',
    marginBottom: 18,
  },
  caja: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginRight: 8,
  },
  numero: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#92400e',
  },
  cajaTexto: {
    color: '#374151',
  },
  botonCerrar: {
    backgroundColor: '#dc2626',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  botonTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});