import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useApp } from '../contexto/AppContext';
import {
  EncuentrosStackParamList,
  Nivel,
  NuevoEncuentro,
} from '../tipos/tipos';

type Props = NativeStackScreenProps<
  EncuentrosStackParamList,
  'FormEncuentro'
>;

const niveles: Nivel[] = ['Principiante', 'Intermedio', 'Avanzado'];

export default function FormEncuentroScreen({
  route,
  navigation,
}: Props) {
  const { obtenerEncuentroPorId, agregarEncuentro, actualizarEncuentro } =
    useApp();

  const id = route.params?.id;

  const [titulo, setTitulo] = useState('');
  const [lugar, setLugar] = useState('');
  const [zona, setZona] = useState('');
  const [dia, setDia] = useState('');
  const [hora, setHora] = useState('');
  const [nivel, setNivel] = useState<Nivel>('Principiante');
  const [cuposTotales, setCuposTotales] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  useEffect(() => {
    if (!id) {
      return;
    }

    const encuentro = obtenerEncuentroPorId(id);

    if (encuentro) {
      setTitulo(encuentro.titulo);
      setLugar(encuentro.lugar);
      setZona(encuentro.zona);
      setDia(encuentro.dia);
      setHora(encuentro.hora);
      setNivel(encuentro.nivel);
      setCuposTotales(String(encuentro.cuposTotales));
      setDescripcion(encuentro.descripcion);
    }
  }, [id]);

  const guardar = async () => {
    if (
      titulo.trim() === '' ||
      lugar.trim() === '' ||
      zona.trim() === '' ||
      dia.trim() === '' ||
      hora.trim() === '' ||
      cuposTotales.trim() === ''
    ) {
      setMensajeError('Completá todos los campos obligatorios.');
      return;
    }

    const cuposNumero = Number(cuposTotales);

    if (Number.isNaN(cuposNumero) || cuposNumero <= 0) {
      setMensajeError('Los cupos deben ser un número mayor a 0.');
      return;
    }

    const encuentro: NuevoEncuentro = {
      titulo: titulo.trim(),
      lugar: lugar.trim(),
      zona: zona.trim(),
      dia: dia.trim(),
      hora: hora.trim(),
      nivel,
      cuposTotales: cuposNumero,
      descripcion: descripcion.trim(),
    };

    if (id) {
      await actualizarEncuentro(id, encuentro);
    } else {
      await agregarEncuentro(encuentro);
    }

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>
          {id ? 'Editar encuentro' : 'Crear encuentro'}
        </Text>

        <Text style={styles.label}>Título *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: Funcional en la plaza"
          value={titulo}
          onChangeText={setTitulo}
        />

        <Text style={styles.label}>Lugar *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: Plaza principal"
          value={lugar}
          onChangeText={setLugar}
        />

        <Text style={styles.label}>Zona *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: San Cristóbal"
          value={zona}
          onChangeText={setZona}
        />

        <Text style={styles.label}>Día *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: Lunes"
          value={dia}
          onChangeText={setDia}
        />

        <Text style={styles.label}>Hora *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: 18:00"
          value={hora}
          onChangeText={setHora}
        />

        <Text style={styles.label}>Nivel</Text>

        {niveles.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.botonNivel,
              nivel === item && styles.botonNivelActivo,
            ]}
            onPress={() => setNivel(item)}
          >
            <Text
              style={[
                styles.botonNivelTexto,
                nivel === item && styles.botonNivelTextoActivo,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.label}>Cupos *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: 8"
          value={cuposTotales}
          onChangeText={setCuposTotales}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Descripción</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="Contá de qué trata el entrenamiento"
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
        />

        {mensajeError !== '' && (
          <Text style={styles.error}>{mensajeError}</Text>
        )}

        <TouchableOpacity style={styles.botonGuardar} onPress={guardar}>
          <Text style={styles.botonTexto}>
            {id ? 'Guardar cambios' : 'Crear encuentro'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  container: {
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 13,
    fontSize: 16,
    marginBottom: 14,
  },
  textarea: {
    height: 90,
    textAlignVertical: 'top',
  },
  botonNivel: {
    borderWidth: 1,
    borderColor: '#2563eb',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  botonNivelActivo: {
    backgroundColor: '#2563eb',
  },
  botonNivelTexto: {
    color: '#2563eb',
    fontWeight: 'bold',
  },
  botonNivelTextoActivo: {
    color: '#ffffff',
  },
  error: {
    color: '#dc2626',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  botonGuardar: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  botonTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});