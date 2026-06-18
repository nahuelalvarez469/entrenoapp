import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useApp } from '../contexto/AppContext';
import { AuthStackParamList } from '../tipos/tipos';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { iniciarSesion } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verPassword, setVerPassword] = useState(false);

  const ingresar = async () => {
    if (email.trim() === '' || password.trim() === '') {
      Alert.alert('Error', 'Ingresá tu email y contraseña.');
      return;
    }

    const resultado = await iniciarSesion(
      email.trim(),
      password
    );

    if (!resultado) {
      Alert.alert(
        'Datos incorrectos',
        'El email o la contraseña no coinciden con un usuario registrado.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>EntrenoApp</Text>

      <Text style={styles.descripcion}>
        Iniciá sesión para encontrar personas y entrenar en grupo.
      </Text>

      <Text style={styles.label}>Email</Text>

      <TextInput
        style={styles.input}
        placeholder="ejemplo@mail.com"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.label}>Contraseña</Text>

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!verPassword}
      />

      <TouchableOpacity
        style={styles.botonVerPassword}
        onPress={() => setVerPassword(!verPassword)}
      >
        <Text style={styles.botonVerPasswordTexto}>
          {verPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.boton} onPress={ingresar}>
        <Text style={styles.botonTexto}>Ingresar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botonSecundario}
        onPress={() => navigation.navigate('Registro')}
      >
        <Text style={styles.botonSecundarioTexto}>
          Crear cuenta nueva
        </Text>
      </TouchableOpacity>

      <Text style={styles.aclaracion}>
        El acceso es local, no usa servidor ni base de datos externa.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 10,
  },
  descripcion: {
    fontSize: 17,
    color: '#1f2937',
    marginBottom: 24,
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
    borderColor: '#bfdbfe',
    borderRadius: 12,
    padding: 13,
    fontSize: 16,
    marginBottom: 14,
  },
  botonVerPassword: {
    marginBottom: 14,
  },
  botonVerPasswordTexto: {
    color: '#2563eb',
    fontWeight: 'bold',
  },
  boton: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  botonTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botonSecundario: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#2563eb',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  botonSecundarioTexto: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 'bold',
  },
  aclaracion: {
    marginTop: 18,
    fontSize: 13,
    color: '#4b5563',
    textAlign: 'center',
  },
});