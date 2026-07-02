import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  Encuentro,
  Nivel,
  NuevoEncuentro,
  Usuario,
} from '../tipos/tipos';

type AppContextType = {
  usuarios: Usuario[];
  usuarioActual: Usuario | null;
  encuentros: Encuentro[];
  registrarUsuario: (
    nombre: string,
    email: string,
    password: string,
    zona: string,
    nivel: Nivel
  ) => Promise<boolean>;
  iniciarSesion: (
    email: string,
    password: string
  ) => Promise<boolean>;
  cerrarSesion: () => Promise<void>;
  agregarEncuentro: (encuentro: NuevoEncuentro) => Promise<void>;
  actualizarEncuentro: (id: string, encuentro: NuevoEncuentro) => Promise<void>;
  eliminarEncuentro: (id: string) => Promise<void>;
  anotarseEncuentro: (id: string) => Promise<void>;
  salirEncuentro: (id: string) => Promise<void>;
  obtenerEncuentroPorId: (id: string) => Encuentro | undefined;
};

const AppContext = createContext<AppContextType | null>(null);

const USUARIOS_KEY = 'ENTRENOAPP_USUARIOS';
const USUARIO_ACTUAL_KEY = 'ENTRENOAPP_USUARIO_ACTUAL';
const ENCUENTROS_KEY = 'ENTRENOAPP_ENCUENTROS';

const adminUsuario: Usuario = {
  id: 'admin',
  nombre: 'Administrador',
  email: 'admin@entrenoapp.com',
  password: 'admin123',
  zona: 'Todas',
  nivel: 'Avanzado',
  rol: 'admin',
};

const encuentrosIniciales: Encuentro[] = [
  {
    id: '1',
    titulo: 'Funcional en la plaza',
    lugar: 'Plaza principal',
    zona: 'San Cristóbal',
    dia: 'Lunes',
    hora: '18:00',
    nivel: 'Principiante',
    cuposTotales: 8,
    anotadosIds: [],
    descripcion: 'Entrenamiento grupal al aire libre con ejercicios básicos.',
    creadorId: 'sistema',
  },
  {
    id: '2',
    titulo: 'Running grupal',
    lugar: 'Parque cercano',
    zona: 'Caballito',
    dia: 'Miércoles',
    hora: '19:00',
    nivel: 'Intermedio',
    cuposTotales: 10,
    anotadosIds: [],
    descripcion: 'Salida grupal para correr a ritmo moderado.',
    creadorId: 'sistema',
  },
  {
    id: '3',
    titulo: 'HIIT avanzado',
    lugar: 'Gimnasio al aire libre',
    zona: 'Boedo',
    dia: 'Viernes',
    hora: '18:30',
    nivel: 'Avanzado',
    cuposTotales: 6,
    anotadosIds: [],
    descripcion: 'Circuito intenso de fuerza, saltos y resistencia.',
    creadorId: 'sistema',
  },
];

type Props = {
  children: ReactNode;
};

export function AppProvider({ children }: Props) {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [usuarioActual, setUsuarioActual] = useState<Usuario | null>(null);
  const [encuentros, setEncuentros] = useState<Encuentro[]>([]);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    const usuariosGuardados = await AsyncStorage.getItem(USUARIOS_KEY);
    const usuarioActualGuardado = await AsyncStorage.getItem(USUARIO_ACTUAL_KEY);
    const encuentrosGuardados = await AsyncStorage.getItem(ENCUENTROS_KEY);

    if (usuariosGuardados) {
      const usuariosParseados: Usuario[] = JSON.parse(usuariosGuardados);

      const usuariosNormalizados = usuariosParseados.map((usuario) => ({
        ...usuario,
        rol: usuario.rol || 'usuario',
      }));

      setUsuarios(usuariosNormalizados);
      await AsyncStorage.setItem(
        USUARIOS_KEY,
        JSON.stringify(usuariosNormalizados)
      );
    }

    if (usuarioActualGuardado) {
      const usuarioParseado: Usuario = JSON.parse(usuarioActualGuardado);

      setUsuarioActual({
        ...usuarioParseado,
        rol: usuarioParseado.rol || 'usuario',
      });
    }

    if (encuentrosGuardados) {
      setEncuentros(JSON.parse(encuentrosGuardados));
    } else {
      setEncuentros(encuentrosIniciales);
      await AsyncStorage.setItem(
        ENCUENTROS_KEY,
        JSON.stringify(encuentrosIniciales)
      );
    }
  };

  const guardarUsuarios = async (nuevaLista: Usuario[]) => {
    setUsuarios(nuevaLista);
    await AsyncStorage.setItem(USUARIOS_KEY, JSON.stringify(nuevaLista));
  };

  const guardarEncuentros = async (nuevaLista: Encuentro[]) => {
    setEncuentros(nuevaLista);
    await AsyncStorage.setItem(ENCUENTROS_KEY, JSON.stringify(nuevaLista));
  };

  const registrarUsuario = async (
    nombre: string,
    email: string,
    password: string,
    zona: string,
    nivel: Nivel
  ) => {
    const existe = usuarios.some(
      (usuario) => usuario.email.toLowerCase() === email.toLowerCase()
    );

    if (existe || email.toLowerCase() === adminUsuario.email) {
      return false;
    }

    const nuevoUsuario: Usuario = {
      id: Date.now().toString(),
      nombre,
      email,
      password,
      zona,
      nivel,
      rol: 'usuario',
    };

    const nuevaLista = [...usuarios, nuevoUsuario];

    await guardarUsuarios(nuevaLista);
    setUsuarioActual(nuevoUsuario);

    await AsyncStorage.setItem(
      USUARIO_ACTUAL_KEY,
      JSON.stringify(nuevoUsuario)
    );

    return true;
  };

  const iniciarSesion = async (email: string, password: string) => {
    if (
      email.toLowerCase() === adminUsuario.email &&
      password === adminUsuario.password
    ) {
      setUsuarioActual(adminUsuario);

      await AsyncStorage.setItem(
        USUARIO_ACTUAL_KEY,
        JSON.stringify(adminUsuario)
      );

      return true;
    }

    const usuario = usuarios.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase() &&
        item.password === password
    );

    if (!usuario) {
      return false;
    }

    const usuarioNormalizado: Usuario = {
      ...usuario,
      rol: usuario.rol || 'usuario',
    };

    setUsuarioActual(usuarioNormalizado);

    await AsyncStorage.setItem(
      USUARIO_ACTUAL_KEY,
      JSON.stringify(usuarioNormalizado)
    );

    return true;
  };

  const cerrarSesion = async () => {
    setUsuarioActual(null);
    await AsyncStorage.removeItem(USUARIO_ACTUAL_KEY);
  };

  const agregarEncuentro = async (encuentro: NuevoEncuentro) => {
    if (!usuarioActual) return;

    const nuevoEncuentro: Encuentro = {
      id: Date.now().toString(),
      ...encuentro,
      anotadosIds: [],
      creadorId: usuarioActual.id,
    };

    await guardarEncuentros([...encuentros, nuevoEncuentro]);
  };

  const actualizarEncuentro = async (id: string, encuentro: NuevoEncuentro) => {
    const nuevaLista = encuentros.map((item) =>
      item.id === id
        ? {
            ...item,
            ...encuentro,
          }
        : item
    );

    await guardarEncuentros(nuevaLista);
  };

  const eliminarEncuentro = async (id: string) => {
    const nuevaLista = encuentros.filter((item) => item.id !== id);
    await guardarEncuentros(nuevaLista);
  };

  const anotarseEncuentro = async (id: string) => {
    if (!usuarioActual || usuarioActual.rol === 'admin') return;

    const nuevaLista = encuentros.map((item) => {
      if (item.id !== id) return item;

      const yaAnotado = item.anotadosIds.includes(usuarioActual.id);
      const estaCompleto = item.anotadosIds.length >= item.cuposTotales;

      if (yaAnotado || estaCompleto) return item;

      return {
        ...item,
        anotadosIds: [...item.anotadosIds, usuarioActual.id],
      };
    });

    await guardarEncuentros(nuevaLista);
  };

  const salirEncuentro = async (id: string) => {
    if (!usuarioActual) return;

    const nuevaLista = encuentros.map((item) =>
      item.id === id
        ? {
            ...item,
            anotadosIds: item.anotadosIds.filter(
              (usuarioId) => usuarioId !== usuarioActual.id
            ),
          }
        : item
    );

    await guardarEncuentros(nuevaLista);
  };

  const obtenerEncuentroPorId = (id: string) => {
    return encuentros.find((item) => item.id === id);
  };

  return (
    <AppContext.Provider
      value={{
        usuarios,
        usuarioActual,
        encuentros,
        registrarUsuario,
        iniciarSesion,
        cerrarSesion,
        agregarEncuentro,
        actualizarEncuentro,
        eliminarEncuentro,
        anotarseEncuentro,
        salirEncuentro,
        obtenerEncuentroPorId,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const contexto = useContext(AppContext);

  if (!contexto) {
    throw new Error('useApp debe usarse dentro de AppProvider');
  }

  return contexto;
}