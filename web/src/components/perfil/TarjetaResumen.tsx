// VISTA: la parte de arriba de "Mi Perfil" (iniciales, nombre, cargo, rol y empresas).
// Solo muestra datos: no tiene estado ni botones, por eso no necesita "use client".
import { ROL_LABELS, type Perfil } from "@espacio/shared";

interface Props {
  perfil: Perfil;
}

// Saca las iniciales: "Juan Stevan Otero" → "JS"
function iniciales(nombre: string): string {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((palabra) => palabra.charAt(0).toUpperCase())
    .join("");
}

// Color de la etiqueta según la empresa
function claseEmpresa(nombre: string): string {
  return nombre.toLowerCase() === "multired"
    ? "bg-multired/15 text-amber-700" // naranja suave para Multired
    : "bg-marca/10 text-marca"; // azul suave para Servired
}

export default function TarjetaResumen({ perfil }: Props) {
  return (
    <section className="flex items-center gap-5 rounded-xl border border-black/5 bg-white p-6 shadow-sm">
      {/* Círculo con las iniciales (más adelante aquí irá la foto) */}
      <div
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-marca text-xl font-semibold text-white"
        aria-hidden="true"
      >
        {iniciales(perfil.nombre)}
      </div>

      <div className="min-w-0">
        <h2 className="truncate text-xl font-semibold">{perfil.nombre}</h2>
        <p className="text-sm text-tinta/60">
          {perfil.cargo ?? "Sin cargo asignado"}
          {perfil.area ? ` · ${perfil.area.nombre}` : ""}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-tinta/5 px-3 py-1 text-xs font-medium">{ROL_LABELS[perfil.rol]}</span>

          {perfil.empresas.map((empresa) => (
            <span
              key={empresa.id}
              className={`rounded-full px-3 py-1 text-xs font-medium ${claseEmpresa(empresa.nombre)}`}
            >
              {empresa.nombre}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}