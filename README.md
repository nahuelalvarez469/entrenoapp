# EntrenoApp

EntrenoApp es una aplicación móvil desarrollada con React Native, Expo y TypeScript.

La app permite que usuarios puedan registrarse de forma local, iniciar sesión y participar en encuentros grupales de entrenamiento en plazas, parques o espacios comunes.

## Funcionalidades

- Registro local de usuario.
- Inicio de sesión local.
- Cierre de sesión.
- Listado de encuentros grupales.
- Creación de nuevos encuentros.
- Edición de encuentros creados por el usuario.
- Eliminación de encuentros creados por el usuario.
- Anotarse y desanotarse de encuentros.
- Control de cupos disponibles.
- Filtro por nivel.
- Filtro por zona del usuario.
- Pantalla de "Mis clases".
- Perfil con datos del usuario.
- Persistencia local con AsyncStorage.
- Compartir encuentro usando Share de React Native.

## Tecnologías utilizadas

- React Native
- Expo
- TypeScript
- React Navigation
- AsyncStorage
- Ionicons

## Cómo ejecutar

Instalar dependencias:

npm install

Iniciar Expo:

npx expo start

Para probar en navegador:

npx expo start --web

## Estructura del proyecto

src/contexto:
Contiene el contexto global de la app, usuarios, sesión y encuentros.

src/navegacion:
Contiene la navegación de autenticación, pestañas y stack de encuentros.

src/pantallas:
Contiene todas las pantallas visibles de la aplicación.

src/tipos:
Contiene los tipos de TypeScript usados en la app.

## Uso de IA

Para este trabajo se utilizó asistencia de IA como apoyo para ordenar la estructura del proyecto, revisar errores y mejorar la explicación del código. La aplicación fue probada y el funcionamiento será explicado en la defensa oral.