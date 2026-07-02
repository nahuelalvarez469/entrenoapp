import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useApp } from '../contexto/AppContext';

export default function MisEncuentrosScreen() {
  const { usuarioActual, encuentros, salirEncuentro } = useApp();

  const misEncuentros = encuentros.filter((encuentro) =>
    usuarioActual
      ? encuentro.anotadosIds.includes(usuarioActual.id)
      : false
  );

  const creadosPorMi = encuentros.filter(
    (encuentro) => encuentro.creadorId === usuarioActual?.id
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mis clases</Text>

      <View style={styles.resumen}>
        <View style={styles.caja}>
          <Text style={styles.numero}>{misEncuentros.length}</Text>
          <Text style={styles.cajaTexto}>Anotado</Text>
        </View>

        <View style={styles.caja}>
          <Text style={styles.numero}>{creadosPorMi.length}</Text>
          <Text style={styles.cajaTexto}>Creadas</Text>
        </View>
      </View>

      {misEncuentros.length === 0 ? (
        <View style={styles.vacio}>
          <Text style={styles.vacioTexto}>
            Todavía no te anotaste a ningún encuentro.
          </Text>
        </View>
      ) : (
        <FlatList
          data={misEncuentros}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitulo}>{item.titulo}</Text>
              <Text style={styles.cardTexto}>Lugar: {item.lugar}</Text>
              <Text style={styles.cardTexto}>Zona: {item.zona}</Text>
              <Text style={styles.cardTexto}>
                {item.dia} - {item.hora}
              </Text>

              <TouchableOpacity
                style={styles.botonSalir}
                onPress={() => salirEncuentro(item.id)}
              >
                <Text style={styles.botonTexto}>Desanotarme</Text>
              </TouchableOpacity>
            </View>
          )}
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
    marginBottom: 14,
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
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  numero: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  cajaTexto: {
    color: '#4b5563',
  },
  lista: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 14,
  },
  cardTitulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 8,
  },
  cardTexto: {
    fontSize: 15,
    color: '#374151',
    marginBottom: 4,
  },
  botonSalir: {
    backgroundColor: '#7c3aed',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  botonTexto: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  vacio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vacioTexto: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});