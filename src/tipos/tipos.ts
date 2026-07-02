export type Nivel = 'Principiante' | 'Intermedio' | 'Avanzado';

export type RolUsuario = 'usuario' | 'admin';

export type Usuario = {
  id: string;
  nombre: string;
  email: string;
  password: string;
  zona: string;
  nivel: Nivel;
  rol: RolUsuario;
};

export type Encuentro = {
  id: string;
  titulo: string;
  lugar: string;
  zona: string;
  dia: string;
  hora: string;
  nivel: Nivel;
  cuposTotales: number;
  anotadosIds: string[];
  descripcion: string;
  creadorId: string;
};

export type NuevoEncuentro = {
  titulo: string;
  lugar: string;
  zona: string;
  dia: string;
  hora: string;
  nivel: Nivel;
  cuposTotales: number;
  descripcion: string;
};

export type AuthStackParamList = {
  Login: undefined;
  Registro: undefined;
};

export type RootTabParamList = {
  Inicio: undefined;
  Encuentros: undefined;
  MisEncuentros: undefined;
  Admin: undefined;
  Perfil: undefined;
};

export type EncuentrosStackParamList = {
  ListaEncuentros: undefined;
  FormEncuentro: {
    id?: string;
  };
  DetalleEncuentro: {
    id: string;
  };
};