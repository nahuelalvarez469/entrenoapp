import React from 'react';
import {
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useApp } from '../contexto/AppContext';
import { EncuentrosStackParamList } from '../tipos/tipos';

type Props = NativeStackScreenProps<
  EncuentrosStackParamList,
  'DetalleEncuentro'
>;

export default function DetalleEncuentroScreen({
  route,
  navigation,
}: Props) {
  const {
    usuarioActual,
    obtenerEncuentroPorId,
    anotarseEncuentro,
    salirEncuentro,
    eliminarEncuentro,
  } = useApp();

  const encuentro = obtenerEncuentroPorId(route.params.id);
  const esAdmin = usuarioActual?.rol === 'admin';

  if (!encuentro) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Encuentro no encontrado</Text>

        <TouchableOpacity
          style={styles.botonVolver}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.botonTexto}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const estoyAnotado = usuarioActual
    ? encuentro.anotadosIds.includes(usuarioActual.id)
    : false;

  const cuposDisponibles =
    encuentro.cuposTotales - encuentro.anotadosIds.length;

  const esCreador = encuentro.creadorId === usuarioActual?.id;
  const puedeGestionar = esAdmin || esCreador;

  const compartir = async () => {
    await Share.share({
      message: `EntrenoApp: ${encuentro.titulo} en ${encuentro.lugar}, ${encuentro.zona}. ${encuentro.dia} a las ${encuentro.hora}.`,
    });
  };

  const confirmarEliminar = async () => {
    await eliminarEncuentro(encuentro.id);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{encuentro.titulo}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Lugar</Text>
        <Text style={styles.valor}>{encuentro.lugar}</Text>

        <Text style={styles.label}>Zona</Text>
        <Text style={styles.valor}>{encuentro.zona}</Text>

        <Text style={styles.label}>Día y hora</Text>
        <Text style={styles.valor}>
          {encuentro.dia} - {encuentro.hora}
        </Text>

        <Text style={styles.label}>Nivel</Text>
        <Text style={styles.valor}>{encuentro.nivel}</Text>

        <Text style={styles.label}>Cupos</Text>
        <Text style={styles.valor}>
          {cuposDisponibles} disponibles de {encuentro.cuposTotales}
        </Text>

        <Text style={styles.label}>Descripción</Text>
        <Text style={styles.valor}>
          {encuentro.descripcion || 'Sin descripción'}
        </Text>

        {esAdmin && (
          <>
            <Text style={styles.label}>Dato administrador</Text>
            <Text style={styles.valor}>Creador: {encuentro.creadorId}</Text>
          </>
        )}
      </View>

      {!esAdmin && (
        <>
          {estoyAnotado ? (
            <TouchableOpacity
              style={styles.botonSalir}
              onPress={() => salirEncuentro(encuentro.id)}
            >
              <Text style={styles.botonTexto}>Salir del encuentro</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[
                styles.botonAnotarse,
                cuposDisponibles === 0 && styles.botonDeshabilitado,
              ]}
              disabled={cuposDisponibles === 0}
              onPress={() => anotarseEncuentro(encuentro.id)}
            >
              <Text style={styles.botonTexto}>
                {cuposDisponibles === 0 ? 'Encuentro completo' : 'Anotarme'}
              </Text>
            </TouchableOpacity>
          )}
        </>
      )}

      <TouchableOpacity style={styles.botonCompartir} onPress={compartir}>
        <Text style={styles.botonTexto}>Compartir encuentro</Text>
      </TouchableOpacity>

      {puedeGestionar && (
        <>
          <TouchableOpacity
            style={styles.botonEditar}
            onPress={() =>
              navigation.navigate('FormEncuentro', {
                id: encuentro.id,
              })
            }
          >
            <Text style={styles.botonTexto}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botonEliminar}
            onPress={confirmarEliminar}
          >
            <Text style={styles.botonTexto}>Eliminar</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity
        style={styles.botonVolver}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.botonTexto}>Volver</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: '#f9fafb',
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6b7280',
    marginTop: 8,
  },
  valor: {
    fontSize: 17,
    color: '#111827',
    marginBottom: 6,
  },
  botonAnotarse: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonSalir: {
    backgroundColor: '#7c3aed',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonCompartir: {
    backgroundColor: '#0f766e',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonEditar: {
    backgroundColor: '#16a34a',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonEliminar: {
    backgroundColor: '#dc2626',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonVolver: {
    backgroundColor: '#6b7280',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  botonDeshabilitado: {
    backgroundColor: '#9ca3af',
  },
  botonTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});