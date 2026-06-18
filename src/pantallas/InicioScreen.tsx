import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useApp } from '../contexto/AppContext';

export default function InicioScreen() {
  const {
    usuarioActual,
    encuentros,
    anotarseEncuentro,
  } = useApp();

  const misEncuentros = encuentros.filter((encuentro) =>
    usuarioActual
      ? encuentro.anotadosIds.includes(usuarioActual.id)
      : false
  );

  const recomendado = encuentros.find((encuentro) => {
    if (!usuarioActual) return false;

    const noEstoyAnotado = !encuentro.anotadosIds.includes(usuarioActual.id);
    const hayCupo = encuentro.anotadosIds.length < encuentro.cuposTotales;

    return (
      noEstoyAnotado &&
      hayCupo &&
      (encuentro.zona.toLowerCase() === usuarioActual.zona.toLowerCase() ||
        encuentro.nivel === usuarioActual.nivel)
    );
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Hola, {usuarioActual?.nombre}</Text>

      <Text style={styles.descripcion}>
        Encontrá personas para entrenar en plazas, parques y espacios comunes.
      </Text>

      <View style={styles.resumen}>
        <View style={styles.caja}>
          <Text style={styles.numero}>{encuentros.length}</Text>
          <Text style={styles.cajaTexto}>Encuentros</Text>
        </View>

        <View style={styles.caja}>
          <Text style={styles.numero}>{misEncuentros.length}</Text>
          <Text style={styles.cajaTexto}>Mis clases</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Encuentro recomendado</Text>

        {recomendado ? (
          <>
            <Text style={styles.nombreEncuentro}>{recomendado.titulo}</Text>
            <Text style={styles.cardTexto}>Zona: {recomendado.zona}</Text>
            <Text style={styles.cardTexto}>
              Día y hora: {recomendado.dia} {recomendado.hora}
            </Text>
            <Text style={styles.cardTexto}>Nivel: {recomendado.nivel}</Text>
            <Text style={styles.cardTexto}>
              Cupos: {recomendado.cuposTotales - recomendado.anotadosIds.length}
            </Text>

            <TouchableOpacity
              style={styles.boton}
              onPress={() => anotarseEncuentro(recomendado.id)}
            >
              <Text style={styles.botonTexto}>Anotarme</Text>
            </TouchableOpacity>
          </>
        ) : (
          <Text style={styles.cardTexto}>
            No hay recomendaciones disponibles por ahora.
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 10,
  },
  descripcion: {
    fontSize: 17,
    color: '#1f2937',
    marginBottom: 22,
  },
  resumen: {
    flexDirection: 'row',
    marginBottom: 22,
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
    color: '#2563eb',
  },
  cajaTexto: {
    fontSize: 14,
    color: '#374151',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 16,
  },
  cardTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10,
  },
  nombreEncuentro: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 8,
  },
  cardTexto: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 5,
  },
  boton: {
    backgroundColor: '#2563eb',
    padding: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  botonTexto: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});