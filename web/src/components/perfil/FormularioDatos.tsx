// VISTA: datos del usuario en "Mi Perfil".
// Muestra todos los datos, pero el usuario solo puede editar celular y extensión.
// Nombre, correo, cédula, rol, empresa, área y cargo los cambia el administrador.
"use client";

import { useState, type FormEvent } from "react";
import { REGLAS_PERFIL, type DatosEditablesPerfil, type Perfil } from "@espacio/shared";

interface Props {
  perfil: Perfil;
}

// Un mensaje de error por cada campo editable (si el campo no tiene error, no aparece)
type Errores = Partial<Record<keyof DatosEditablesPerfil, string>>;

// Revisa los datos antes de enviarlos. Devuelve los errores encontrados (vacío = todo bien).
// El backend vuelve a validar: esto es solo para avisar al usuario al instante.
function validar(datos: DatosEditablesPerfil): Errores {
  const errores: Errores = {};

  // Celular opcional: si lo escribe, 10 dígitos y empieza por 3
  if (datos.celular && !/^3\d{9}$/.test(datos.celular)) {
    errores.celular = `Debe tener ${REGLAS_PERFIL.celularLargo} dígitos y empezar por 3`;
  }

  // Extensión opcional: solo números y con largo máximo
  if (datos.extension) {
    if (!/^\d+$/.test(datos.extension)) {
      errores.extension = "Solo se permiten números";
    } else if (datos.extension.length > REGLAS_PERFIL.extensionMax) {
      errores.extension = `Máximo ${REGLAS_PERFIL.extensionMax} dígitos`;
    }
  }

  return errores;
}

// Toma del perfil solo lo que el usuario puede editar
function datosIniciales(perfil: Perfil): DatosEditablesPerfil {
  return { celular: perfil.celular, extension: perfil.extension };
}

export default function FormularioDatos({ perfil }: Props) {
  // Estado del formulario
  const [datos, setDatos] = useState<DatosEditablesPerfil>(() => datosIniciales(perfil));
  const [editando, setEditando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errores, setErrores] = useState<Errores>({});
  const [mensaje, setMensaje] = useState<string | null>(null);

  // Se llama cada vez que el usuario escribe en un campo
  function cambiar(campo: keyof DatosEditablesPerfil, valor: string) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor === "" ? null : valor }));
    setErrores((anterior) => ({ ...anterior, [campo]: undefined }));
    setMensaje(null);
  }

  function cancelar() {
    setDatos(datosIniciales(perfil));
    setErrores({});
    setEditando(false);
  }

  async function guardar(evento: FormEvent) {
    evento.preventDefault(); // evita que el navegador recargue la página

    const encontrados = validar(datos);
    if (Object.keys(encontrados).length > 0) {
      setErrores(encontrados);
      return;
    }

    setGuardando(true);
    try {
      // TEMPORAL: simula la espera del backend.
      // Cuando exista el backend se cambia por: await api.put("/perfil", datos);
      await new Promise((resolver) => setTimeout(resolver, 800));
      setMensaje("Tus datos se actualizaron");
      setEditando(false);
    } finally {
      setGuardando(false); // se ejecuta siempre, salga bien o mal
    }
  }

  return (
    <form onSubmit={guardar} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Datos personales</h3>
        {!editando && (
          <button
            type="button"
            onClick={() => {
              setMensaje(null);
              setEditando(true);
            }}
            className="rounded-lg border border-marca/30 px-4 py-1.5 text-sm font-medium text-marca hover:bg-marca/5"
          >
            Editar
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <CampoBloqueado etiqueta="Nombre" valor={perfil.nombre} />
        <CampoBloqueado etiqueta="Cédula" valor={perfil.documento} />
        <CampoBloqueado etiqueta="Correo" valor={perfil.email} />
        <CampoBloqueado etiqueta="Empresa" valor={perfil.empresas.map((e) => e.nombre).join(" y ")} />
        <CampoBloqueado etiqueta="Área" valor={perfil.area?.nombre ?? "Sin área"} />
        <CampoBloqueado etiqueta="Cargo" valor={perfil.cargo ?? "Sin cargo"} />

        <CampoEditable
          etiqueta="Celular"
          valor={datos.celular}
          vacio="Sin celular"
          editando={editando}
          error={errores.celular}
          maxLength={REGLAS_PERFIL.celularLargo}
          onCambiar={(valor) => cambiar("celular", valor)}
        />
        <CampoEditable
          etiqueta="Extensión"
          valor={datos.extension}
          vacio="Sin extensión"
          editando={editando}
          error={errores.extension}
          maxLength={REGLAS_PERFIL.extensionMax}
          onCambiar={(valor) => cambiar("extension", valor)}
        />
      </div>

      {mensaje && <p className="mt-4 text-sm text-exito">{mensaje}</p>}

      {editando && (
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={cancelar}
            disabled={guardando}
            className="rounded-lg px-4 py-2 text-sm font-medium text-tinta/70 hover:bg-black/5 disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={guardando}
            className="rounded-lg bg-marca px-4 py-2 text-sm font-medium text-white hover:bg-marca-claro disabled:opacity-50"
          >
            {guardando ? "Guardando…" : "Guardar"}
          </button>
        </div>
      )}
    </form>
  );
}

// Campo que el usuario NO puede cambiar (lo actualiza el administrador)
function CampoBloqueado({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium text-tinta/60">{etiqueta}</p>
      <p className="rounded-lg bg-fondo px-3 py-2 text-sm text-tinta/70" title="Lo actualiza el administrador">
        {valor}
      </p>
    </div>
  );
}

interface CampoEditableProps {
  etiqueta: string;
  valor: string | null;
  vacio: string; // texto que se muestra si no hay valor
  editando: boolean;
  error?: string;
  maxLength: number;
  onCambiar: (valor: string) => void;
}

// Campo que el usuario SÍ puede cambiar: texto en modo lectura, input en modo edición
function CampoEditable({ etiqueta, valor, vacio, editando, error, maxLength, onCambiar }: CampoEditableProps) {
  const id = `campo-${etiqueta.toLowerCase()}`;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-medium text-tinta/60">
        {etiqueta}
      </label>

      {editando ? (
        <input
          id={id}
          value={valor ?? ""}
          onChange={(e) => onCambiar(e.target.value)}
          inputMode="numeric"
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-marca/30 ${
            error ? "border-alerta" : "border-black/15"
          }`}
        />
      ) : (
        <p className="px-3 py-2 text-sm">{valor ?? <span className="text-tinta/40">{vacio}</span>}</p>
      )}

      {error && <p className="mt-1 text-xs text-alerta">{error}</p>}
    </div>
  );
}