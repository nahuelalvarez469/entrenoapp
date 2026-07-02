import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useApp } from '../contexto/AppContext';

export default function AdminScreen() {
  const { usuarios, encuentros } = useApp();

  const totalAnotados = encuentros.reduce(
    (total, encuentro) => total + encuentro.anotadosIds.length,
    0
  );

  const encuentrosCompletos = encuentros.filter(
    (encuentro) => encuentro.anotadosIds.length >= encuentro.cuposTotales
  ).length;

  const cuposTotales = encuentros.reduce(
    (total, encuentro) => total + encuentro.cuposTotales,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Panel administrador</Text>

      <Text style={styles.descripcion}>
        Resumen general de usuarios, encuentros y cupos de la aplicación.
      </Text>

      <View style={styles.resumen}>
        <View style={styles.caja}>
          <Text style={styles.numero}>{usuarios.length}</Text>
          <Text style={styles.cajaTexto}>Usuarios</Text>
        </View>

        <View style={styles.caja}>
          <Text style={styles.numero}>{encuentros.length}</Text>
          <Text style={styles.cajaTexto}>Encuentros</Text>
        </View>

        <View style={styles.caja}>
          <Text style={styles.numero}>{totalAnotados}</Text>
          <Text style={styles.cajaTexto}>Anotados</Text>
        </View>
      </View>

      <View style={styles.cardEstadisticas}>
        <Text style={styles.subtitulo}>Estadísticas</Text>

        <Text style={styles.texto}>
          Cupos totales disponibles en la app: {cuposTotales}
        </Text>

        <Text style={styles.texto}>
          Encuentros completos: {encuentrosCompletos}
        </Text>

        <Text style={styles.texto}>
          Cupos libres: {cuposTotales - totalAnotados}
        </Text>
      </View>

      <Text style={styles.subtitulo}>Usuarios registrados</Text>

      {usuarios.length === 0 ? (
        <Text style={styles.textoVacio}>
          Todavía no hay usuarios registrados.
        </Text>
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => {
            const encuentrosDelUsuario = encuentros.filter((encuentro) =>
              encuentro.anotadosIds.includes(item.id)
            ).length;

            const encuentrosCreados = encuentros.filter(
              (encuentro) => encuentro.creadorId === item.id
            ).length;

            return (
              <View style={styles.usuarioCard}>
                <Text style={styles.usuarioNombre}>{item.nombre}</Text>
                <Text style={styles.cardTexto}>Email: {item.email}</Text>
                <Text style={styles.cardTexto}>Zona: {item.zona}</Text>
                <Text style={styles.cardTexto}>Nivel: {item.nivel}</Text>
                <Text style={styles.cardTexto}>
                  Encuentros anotado: {encuentrosDelUsuario}
                </Text>
                <Text style={styles.cardTexto}>
                  Encuentros creados: {encuentrosCreados}
                </Text>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: '#f9fafb',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 6,
  },
  descripcion: {
    fontSize: 15,
    color: '#4b5563',
    marginBottom: 14,
  },
  resumen: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  caja: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 14,
    alignItems: 'center',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  numero: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  cajaTexto: {
    color: '#374151',
    fontSize: 13,
  },
  cardEstadisticas: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 16,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10,
    marginTop: 8,
  },
  texto: {
    fontSize: 15,
    color: '#374151',
    marginBottom: 6,
  },
  lista: {
    paddingBottom: 20,
  },
  usuarioCard: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 8,
  },
  usuarioNombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  cardTexto: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  textoVacio: {
    color: '#6b7280',
    fontSize: 15,
  },
});