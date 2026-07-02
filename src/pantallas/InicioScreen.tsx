import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useApp } from '../contexto/AppContext';

export default function InicioScreen() {
  const {
    usuarioActual,
    encuentros,
    anotarseEncuentro,
  } = useApp();

  const esAdmin = usuarioActual?.rol === 'admin';

  const misEncuentros = encuentros.filter((encuentro) =>
    usuarioActual
      ? encuentro.anotadosIds.includes(usuarioActual.id)
      : false
  );

  const creadosPorMi = encuentros.filter(
    (encuentro) => encuentro.creadorId === usuarioActual?.id
  );

  const recomendado = encuentros.find((encuentro) => {
    if (!usuarioActual || esAdmin) return false;

    const noEstoyAnotado = !encuentro.anotadosIds.includes(usuarioActual.id);
    const hayCupo = encuentro.anotadosIds.length < encuentro.cuposTotales;

    return (
      noEstoyAnotado &&
      hayCupo &&
      (encuentro.zona.toLowerCase() === usuarioActual.zona.toLowerCase() ||
        encuentro.nivel === usuarioActual.nivel)
    );
  });

  const totalAnotados = encuentros.reduce(
    (total, encuentro) => total + encuentro.anotadosIds.length,
    0
  );

  const cuposDisponibles = recomendado
    ? recomendado.cuposTotales - recomendado.anotadosIds.length
    : 0;

  return (
    <ScrollView style={styles.fondo} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.saludo}>Bienvenido/a</Text>
          <Text style={styles.nombre}>{usuarioActual?.nombre}</Text>
        </View>

        <View style={styles.iconoHeader}>
          <Ionicons
            name={esAdmin ? 'shield-checkmark' : 'barbell'}
            size={34}
            color="#ffffff"
          />
        </View>

        <View style={styles.infoUsuario}>
          <View style={styles.infoItem}>
            <Ionicons name="location-outline" size={18} color="#dbeafe" />
            <Text style={styles.infoTexto}>
              Zona: {usuarioActual?.zona}
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="star-outline" size={18} color="#dbeafe" />
            <Text style={styles.infoTexto}>
              Nivel: {usuarioActual?.nivel}
            </Text>
          </View>
        </View>

        <Text style={styles.frase}>
          Entrená con personas de tu zona y sumate a encuentros grupales.
        </Text>
      </View>

      <View style={styles.estadisticas}>
        <View style={styles.caja}>
          <Ionicons name="people-outline" size={24} color="#2563eb" />
          <Text style={styles.numero}>{encuentros.length}</Text>
          <Text style={styles.cajaTexto}>Encuentros</Text>
        </View>

        <View style={styles.caja}>
          <Ionicons name="calendar-outline" size={24} color="#2563eb" />
          <Text style={styles.numero}>
            {esAdmin ? totalAnotados : misEncuentros.length}
          </Text>
          <Text style={styles.cajaTexto}>
            {esAdmin ? 'Anotados' : 'Mis clases'}
          </Text>
        </View>

        <View style={styles.caja}>
          <Ionicons name="fitness-outline" size={24} color="#2563eb" />
          <Text style={styles.numero}>
            {esAdmin ? 'Admin' : creadosPorMi.length}
          </Text>
          <Text style={styles.cajaTexto}>
            {esAdmin ? 'Rol' : 'Creados'}
          </Text>
        </View>
      </View>

      {esAdmin ? (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="shield-checkmark-outline" size={24} color="#2563eb" />
            <Text style={styles.cardTitulo}>Modo administrador</Text>
          </View>

          <Text style={styles.cardTexto}>
            Tenés acceso a la gestión general de la aplicación. Podés revisar
            usuarios registrados, encuentros activos y la cantidad de personas
            anotadas.
          </Text>

          <View style={styles.adminResumen}>
            <Text style={styles.adminDato}>
              Usuarios registrados y estadísticas disponibles en la pestaña Admin.
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="flame-outline" size={24} color="#dc2626" />
            <Text style={styles.cardTitulo}>Encuentro recomendado</Text>
          </View>

          {recomendado ? (
            <>
              <Text style={styles.encuentroTitulo}>{recomendado.titulo}</Text>

              <View style={styles.detalleFila}>
                <Ionicons name="location-outline" size={18} color="#4b5563" />
                <Text style={styles.cardTexto}>
                  {recomendado.lugar} - {recomendado.zona}
                </Text>
              </View>

              <View style={styles.detalleFila}>
                <Ionicons name="time-outline" size={18} color="#4b5563" />
                <Text style={styles.cardTexto}>
                  {recomendado.dia} a las {recomendado.hora}
                </Text>
              </View>

              <View style={styles.detalleFila}>
                <Ionicons name="people-outline" size={18} color="#4b5563" />
                <Text style={styles.cardTexto}>
                  Cupos disponibles: {cuposDisponibles}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.botonPrincipal}
                onPress={() => anotarseEncuentro(recomendado.id)}
              >
                <Text style={styles.botonPrincipalTexto}>Anotarme</Text>
              </TouchableOpacity>
            </>
          ) : (
            <Text style={styles.cardTexto}>
              No hay recomendaciones disponibles por ahora. Podés buscar otros
              encuentros desde la pestaña Encuentros.
            </Text>
          )}
        </View>
      )}

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="flash-outline" size={24} color="#f59e0b" />
          <Text style={styles.cardTitulo}>Actividad</Text>
        </View>

        <Text style={styles.cardTexto}>
          Encuentros creados: {esAdmin ? encuentros.length : creadosPorMi.length}
        </Text>

        <Text style={styles.cardTexto}>
          Encuentros anotado: {esAdmin ? totalAnotados : misEncuentros.length}
        </Text>

        <Text style={styles.cardTexto}>
          Rol actual: {esAdmin ? 'Administrador' : 'Usuario'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: '#eef4ff',
  },

  container: {
    padding: 20,
    paddingBottom: 90,
  },

  header: {
    backgroundColor: '#1e3a8a',
    padding: 22,
    borderRadius: 24,
    marginBottom: 18,
  },

  saludo: {
    color: '#dbeafe',
    fontSize: 16,
    fontWeight: '600',
  },

  nombre: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 4,
  },

  iconoHeader: {
    position: 'absolute',
    right: 22,
    top: 22,
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 18,
  },

  infoUsuario: {
    marginTop: 18,
  },

  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  infoTexto: {
    color: '#dbeafe',
    fontSize: 15,
    marginLeft: 6,
  },

  frase: {
    color: '#ffffff',
    fontSize: 16,
    marginTop: 14,
    lineHeight: 22,
  },

  estadisticas: {
    flexDirection: 'row',
    marginBottom: 18,
  },

  caja: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 18,
    alignItems: 'center',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  numero: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563eb',
    marginTop: 6,
  },

  cajaTexto: {
    fontSize: 12,
    color: '#374151',
    marginTop: 2,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 22,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  cardTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 8,
  },

  encuentroTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 12,
  },

  detalleFila: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  cardTexto: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 22,
  },

  botonPrincipal: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 14,
  },

  botonPrincipalTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  adminResumen: {
    backgroundColor: '#eff6ff',
    padding: 12,
    borderRadius: 14,
    marginTop: 14,
  },

  adminDato: {
    color: '#1e3a8a',
    fontWeight: 'bold',
    fontSize: 15,
  },
});