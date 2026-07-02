import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useApp } from '../contexto/AppContext';
import { EncuentrosStackParamList, Nivel } from '../tipos/tipos';

type Props = NativeStackScreenProps<
  EncuentrosStackParamList,
  'ListaEncuentros'
>;

type FiltroNivel = 'Todos' | Nivel;

export default function EncuentrosScreen({ navigation }: Props) {
  const {
    usuarioActual,
    encuentros,
    anotarseEncuentro,
    salirEncuentro,
    eliminarEncuentro,
  } = useApp();

  const [filtroNivel, setFiltroNivel] = useState<FiltroNivel>('Todos');
  const [soloMiZona, setSoloMiZona] = useState(false);

  const esAdmin = usuarioActual?.rol === 'admin';

  const encuentrosFiltrados = encuentros.filter((encuentro) => {
    const coincideNivel =
      filtroNivel === 'Todos' || encuentro.nivel === filtroNivel;

    const coincideZona =
      esAdmin ||
      !soloMiZona ||
      encuentro.zona.toLowerCase() === usuarioActual?.zona.toLowerCase();

    return coincideNivel && coincideZona;
  });

  const confirmarEliminar = (id: string) => {
    eliminarEncuentro(id);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Encuentros</Text>

      <Text style={styles.descripcion}>
        Buscá grupos para entrenar o creá uno nuevo.
      </Text>

      <TouchableOpacity
        style={styles.botonAgregar}
        onPress={() => navigation.navigate('FormEncuentro', {})}
      >
        <Text style={styles.botonAgregarTexto}>Crear encuentro</Text>
      </TouchableOpacity>

      <View style={styles.filtros}>
        {(['Todos', 'Principiante', 'Intermedio', 'Avanzado'] as FiltroNivel[]).map(
          (nivel) => (
            <TouchableOpacity
              key={nivel}
              style={[
                styles.filtroBoton,
                filtroNivel === nivel && styles.filtroActivo,
              ]}
              onPress={() => setFiltroNivel(nivel)}
            >
              <Text
                style={[
                  styles.filtroTexto,
                  filtroNivel === nivel && styles.filtroTextoActivo,
                ]}
              >
                {nivel}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      {!esAdmin && (
        <TouchableOpacity
          style={[
            styles.botonZona,
            soloMiZona && styles.botonZonaActivo,
          ]}
          onPress={() => setSoloMiZona(!soloMiZona)}
        >
          <Text
            style={[
              styles.botonZonaTexto,
              soloMiZona && styles.botonZonaTextoActivo,
            ]}
          >
            {soloMiZona ? 'Mostrando mi zona' : 'Filtrar por mi zona'}
          </Text>
        </TouchableOpacity>
      )}

      {encuentrosFiltrados.length === 0 ? (
        <View style={styles.vacio}>
          <Text style={styles.vacioTexto}>
            No hay encuentros disponibles con esos filtros.
          </Text>
        </View>
      ) : (
        <FlatList
          data={encuentrosFiltrados}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => {
            const estoyAnotado = usuarioActual
              ? item.anotadosIds.includes(usuarioActual.id)
              : false;

            const cuposDisponibles =
              item.cuposTotales - item.anotadosIds.length;

            const esCreador = item.creadorId === usuarioActual?.id;
            const puedeGestionar = esAdmin || esCreador;

            return (
              <View style={styles.card}>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('DetalleEncuentro', {
                      id: item.id,
                    })
                  }
                >
                  <Text style={styles.cardTitulo}>{item.titulo}</Text>
                  <Text style={styles.cardTexto}>Lugar: {item.lugar}</Text>
                  <Text style={styles.cardTexto}>Zona: {item.zona}</Text>
                  <Text style={styles.cardTexto}>
                    {item.dia} - {item.hora}
                  </Text>
                  <Text style={styles.cardTexto}>Nivel: {item.nivel}</Text>

                  <Text
                    style={[
                      styles.cupos,
                      cuposDisponibles === 0 && styles.sinCupos,
                    ]}
                  >
                    Cupos disponibles: {cuposDisponibles}
                  </Text>

                  {esAdmin && (
                    <Text style={styles.adminInfo}>
                      Admin: creador {item.creadorId}
                    </Text>
                  )}
                </TouchableOpacity>

                {!esAdmin && (
                  <>
                    {estoyAnotado ? (
                      <TouchableOpacity
                        style={styles.botonSalir}
                        onPress={() => salirEncuentro(item.id)}
                      >
                        <Text style={styles.botonTexto}>Salir</Text>
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity
                        style={[
                          styles.botonAnotarse,
                          cuposDisponibles === 0 && styles.botonDeshabilitado,
                        ]}
                        disabled={cuposDisponibles === 0}
                        onPress={() => anotarseEncuentro(item.id)}
                      >
                        <Text style={styles.botonTexto}>
                          {cuposDisponibles === 0 ? 'Completo' : 'Anotarme'}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </>
                )}

                {puedeGestionar && (
                  <View style={styles.filaBotones}>
                    <TouchableOpacity
                      style={styles.botonEditar}
                      onPress={() =>
                        navigation.navigate('FormEncuentro', {
                          id: item.id,
                        })
                      }
                    >
                      <Text style={styles.botonTexto}>Editar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.botonEliminar}
                      onPress={() => confirmarEliminar(item.id)}
                    >
                      <Text style={styles.botonTexto}>Eliminar</Text>
                    </TouchableOpacity>
                  </View>
                )}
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
  botonAgregar: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  botonAgregarTexto: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  filtros: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  filtroBoton: {
    borderWidth: 1,
    borderColor: '#2563eb',
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 10,
    marginRight: 8,
    marginBottom: 8,
  },
  filtroActivo: {
    backgroundColor: '#2563eb',
  },
  filtroTexto: {
    color: '#2563eb',
    fontWeight: 'bold',
    fontSize: 13,
  },
  filtroTextoActivo: {
    color: '#ffffff',
  },
  botonZona: {
    borderWidth: 1,
    borderColor: '#16a34a',
    padding: 11,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  botonZonaActivo: {
    backgroundColor: '#16a34a',
  },
  botonZonaTexto: {
    color: '#16a34a',
    fontWeight: 'bold',
  },
  botonZonaTextoActivo: {
    color: '#ffffff',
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
  cupos: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  sinCupos: {
    color: '#dc2626',
  },
  adminInfo: {
    marginTop: 6,
    color: '#7c3aed',
    fontWeight: 'bold',
  },
  botonAnotarse: {
    backgroundColor: '#2563eb',
    padding: 11,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  botonSalir: {
    backgroundColor: '#7c3aed',
    padding: 11,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  botonDeshabilitado: {
    backgroundColor: '#9ca3af',
  },
  filaBotones: {
    flexDirection: 'row',
    marginTop: 10,
  },
  botonEditar: {
    flex: 1,
    backgroundColor: '#16a34a',
    padding: 11,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  botonEliminar: {
    flex: 1,
    backgroundColor: '#dc2626',
    padding: 11,
    borderRadius: 10,
    alignItems: 'center',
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
    color: '#6b7280',
    fontSize: 16,
    textAlign: 'center',
  },
});