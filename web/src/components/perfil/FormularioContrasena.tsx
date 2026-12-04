// VISTA: cambiar la contraseña en "Mi Perfil".
// Pide la contraseña actual, la nueva y la confirmación.
// Cuando exista el backend, al cambiarla se cerrarán las demás sesiones abiertas del usuario.
"use client";

import { useState, type FormEvent } from "react";
import { REGLAS_PERFIL, type CambioContrasena } from "@espacio/shared";

type Campo = keyof CambioContrasena;
type Errores = Partial<Record<Campo, string>>;

const VACIO: CambioContrasena = { actual: "", nueva: "", confirmacion: "" };

// Revisa los datos antes de enviarlos. El backend vuelve a validar.
function validar(datos: CambioContrasena): Errores {
  const errores: Errores = {};

  if (!datos.actual) errores.actual = "Escribe tu contraseña actual";

  if (!datos.nueva) {
    errores.nueva = "Escribe la nueva contraseña";
  } else if (datos.nueva.length < REGLAS_PERFIL.contrasenaMin) {
    errores.nueva = `Debe tener mínimo ${REGLAS_PERFIL.contrasenaMin} caracteres`;
  } else if (datos.nueva === datos.actual) {
    errores.nueva = "Debe ser diferente a la actual";
  }

  if (datos.confirmacion !== datos.nueva) {
    errores.confirmacion = "Las contraseñas no coinciden";
  }

  return errores;
}

export default function FormularioContrasena() {
  const [datos, setDatos] = useState<CambioContrasena>(VACIO);
  const [ver, setVer] = useState(false); // mostrar u ocultar lo escrito
  const [guardando, setGuardando] = useState(false);
  const [errores, setErrores] = useState<Errores>({});
  const [mensaje, setMensaje] = useState<string | null>(null);

  function cambiar(campo: Campo, valor: string) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
    setErrores((anterior) => ({ ...anterior, [campo]: undefined }));
    setMensaje(null);
  }

  async function guardar(evento: FormEvent) {
    evento.preventDefault();

    const encontrados = validar(datos);
    if (Object.keys(encontrados).length > 0) {
      setErrores(encontrados);
      return;
    }

    setGuardando(true);
    try {
      // TEMPORAL: simula la espera del backend.
      // Cuando exista el backend se cambia por: await api.put("/perfil/contrasena", datos);
      await new Promise((resolver) => setTimeout(resolver, 800));
      setDatos(VACIO); // no dejar contraseñas escritas en pantalla
      setVer(false);
      setMensaje("Tu contraseña se cambió. Las demás sesiones abiertas se cerrarán.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form onSubmit={guardar} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm" noValidate>
      <h3 className="text-lg font-semibold">Cambiar contraseña</h3>
      <p className="mb-5 text-sm text-tinta/60">
        Mínimo {REGLAS_PERFIL.contrasenaMin} caracteres. Al cambiarla se cerrará tu sesión en los demás equipos.
      </p>

      <div className="space-y-4">
        <CampoContrasena
          id="contrasena-actual"
          etiqueta="Contraseña actual"
          valor={datos.actual}
          ver={ver}
          error={errores.actual}
          autoComplete="current-password"
          onCambiar={(valor) => cambiar("actual", valor)}
        />
        <CampoContrasena
          id="contrasena-nueva"
          etiqueta="Nueva contraseña"
          valor={datos.nueva}
          ver={ver}
          error={errores.nueva}
          autoComplete="new-password"
          onCambiar={(valor) => cambiar("nueva", valor)}
        />
        <CampoContrasena
          id="contrasena-confirmacion"
          etiqueta="Confirmar nueva contraseña"
          valor={datos.confirmacion}
          ver={ver}
          error={errores.confirmacion}
          autoComplete="new-password"
          onCambiar={(valor) => cambiar("confirmacion", valor)}
        />
      </div>

      <label className="mt-4 flex items-center gap-2 text-sm text-tinta/70">
        <input type="checkbox" checked={ver} onChange={(e) => setVer(e.target.checked)} />
        Mostrar contraseñas
      </label>

      {mensaje && <p className="mt-4 text-sm text-exito">{mensaje}</p>}

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={guardando}
          className="rounded-lg bg-marca px-4 py-2 text-sm font-medium text-white hover:bg-marca-claro disabled:opacity-50"
        >
          {guardando ? "Cambiando…" : "Cambiar contraseña"}
        </button>
      </div>
    </form>
  );
}

interface CampoContrasenaProps {
  id: string;
  etiqueta: string;
  valor: string;
  ver: boolean;
  error?: string;
  autoComplete: "current-password" | "new-password";
  onCambiar: (valor: string) => void;
}

function CampoContrasena({ id, etiqueta, valor, ver, error, autoComplete, onCambiar }: CampoContrasenaProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-medium text-tinta/60">
        {etiqueta}
      </label>
      <input
        id={id}
        type={ver ? "text" : "password"}
        value={valor}
        onChange={(e) => onCambiar(e.target.value)}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-marca/30 ${
          error ? "border-alerta" : "border-black/15"
        }`}
      />
      {error && <p className="mt-1 text-xs text-alerta">{error}</p>}
    </div>
  );
}