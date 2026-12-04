// shared/types/perfil.ts
// Tipos del modulo "Mi Perfil".
// Los usa la web (para pintar la pantalla y el formulario)
// y despues el backend (para responder y validar). Asi los dos hablan "el mismo idioma".

import type { Rol } from "./usuario";


// 1. Lo que se MUESTRA en el perfil (lo que devolvera GET /api/perfil)
export interface Perfil {
  id: string;
  documento: string;            // cedula: con esto inicia sesion (no editable)
  nombre: string;               // lo cambia solo el administrador (no editable)
  email: string;                // lo define la empresa (no editable)
  celular: string | null;       // editable; null si todavia no lo ha puesto
  extension: string | null;     // editable; null si no tiene
  rol: Rol;                     // lo asigna el administrador
  cargo: string | null;         // lo asigna el administrador
  empresa: { id: string; nombre: string };          // empresa principal
  area: { id: string; nombre: string } | null;      // puede no tener area
  empresas: { id: string; nombre: string }[];       // una o las dos empresas
  ultimoAcceso: string | null;  // fecha en texto ISO, ej. "2026-12-01T15:02:00.000Z"
}


// 2. Lo que el usuario PUEDE CAMBIAR (lo que enviara PUT /api/perfil)
export interface DatosEditablesPerfil {
    celular: string | null;
    extension: string | null;
}

// 3. Lo que envia el formulario de contrasena (PUT /api/perfil/contrasena)
export interface CambioContrasena {
   actual: string;
   nueva: string;
   confirmacion: string;
}


// 4. Reglas compartidas: los mismos limites en la web y en el backend
export const REGLAS_PERFIL = {
  nombreMin: 3,
  nombreMax: 150,          // igual al largo de la columna "nombre" en la BD
  celularLargo: 10,        // celular colombiano: 10 digitos, empieza por 3
  extensionMax: 6,
  contrasenaMin: 10,       // la misma regla que usamos para el administrador
} as const;