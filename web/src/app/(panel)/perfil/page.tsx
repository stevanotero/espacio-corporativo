import Encabezado from "@/components/layout/Encabezado";
import FormularioContrasena from "@/components/perfil/FormularioContrasena";
import FormularioDatos from "@/components/perfil/FormularioDatos";
import TarjetaResumen from "@/components/perfil/TarjetaResumen";
import { perfilMock } from "./perfil.mock";

// VISTA: página "Mi Perfil".
// TEMPORAL: usa datos de prueba (perfil.mock.ts) hasta que exista GET /api/perfil.
export default function PerfilPage() {
  return (
    <>
      <Encabezado seccion="Mi Perfil" titulo="Mi Perfil" />
      <main className="space-y-6 p-8">
        <TarjetaResumen perfil={perfilMock} />
        {/* En pantallas grandes: datos a la izquierda (más ancho) y contraseña a la derecha */}
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <FormularioDatos perfil={perfilMock} />
          <FormularioContrasena />
        </div>
      </main>
    </>
  );
}