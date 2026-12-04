// web/src/app/(panel)/perfil/perfil.mock.ts
// DATOS DE PRUEBA TEMPORALES.
// Sirven para construir la pantalla sin tener todavía el backend.
// Cuando exista GET /api/perfil, este archivo se BORRA y se cambia por la petición real.

import type { Perfil } from "@espacio/shared";

export const perfilMock: Perfil = {
  id: "00000000-0000-0000-0000-000000000001",
  documento: "123456789",
  nombre: "Juan Stevan Otero",
  email: "admin@espacio.local",
  celular: "3001234567",
  extension: null,
  rol: "admin",
  cargo: "Desarrollador",
  empresa: { id: "emp-servired", nombre: "Servired" },
  area: { id: "area-ti", nombre: "Tecnología" },
  empresas: [
    { id: "emp-servired", nombre: "Servired" },
    { id: "emp-multired", nombre: "Multired" },
  ],
  ultimoAcceso: "2026-12-02T13:00:00.000Z",
};