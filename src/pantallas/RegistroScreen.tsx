import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { useApp } from '../contexto/AppContext';
import { Nivel } from '../tipos/tipos';

const niveles: Nivel[] = ['Principiante', 'Intermedio', 'Avanzado'];

export default function RegistroScreen() {
  const { registrarUsuario } = useApp();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verPassword, setVerPassword] = useState(false);
  const [zona, setZona] = useState('');
  const [nivel, setNivel] = useState<Nivel>('Principiante');
  const [error, setError] = useState('');

  const registrar = async () => {
    if (
      nombre.trim() === '' ||
      email.trim() === '' ||
      password.trim() === '' ||
      zona.trim() === ''
    ) {
      setError('Completá todos los campos obligatorios.');
      return;
    }

    if (!email.includes('@')) {
      setError('Ingresá un email válido.');
      return;
    }

    if (password.length < 4) {
      setError('La contraseña debe tener al menos 4 caracteres.');
      return;
    }

    const resultado = await registrarUsuario(
      nombre.trim(),
      email.trim(),
      password,
      zona.trim(),
      nivel
    );

    if (!resultado) {
      setError('Ya existe un usuario registrado con ese email.');
      return;
    }

    setError('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Crear cuenta</Text>

      <Text style={styles.descripcion}>
        Registrate para poder anotarte a entrenamientos grupales.
      </Text>

      <Text style={styles.label}>Nombre *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: Nahuel"
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={styles.label}>Email *</Text>
      <TextInput
        style={styles.input}
        placeholder="ejemplo@mail.com"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.label}>Contraseña *</Text>
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!verPassword}
      />

      <TouchableOpacity
        onPress={() => setVerPassword(!verPassword)}
      >
        <Text style={styles.verPassword}>
          {verPassword
            ? 'Ocultar contraseña'
            : 'Mostrar contraseña'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.label}>Zona *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: San Cristóbal"
        value={zona}
        onChangeText={setZona}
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

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      <TouchableOpacity style={styles.boton} onPress={registrar}>
        <Text style={styles.botonTexto}>Registrarme</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#f9fafb',
    flexGrow: 1,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  descripcion: {
    fontSize: 16,
    color: '#4b5563',
    marginBottom: 22,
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
  verPassword: {
    color: '#2563eb',
    fontWeight: 'bold',
    marginBottom: 14,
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
    marginTop: 6,
    marginBottom: 12,
  },
  boton: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  botonTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});