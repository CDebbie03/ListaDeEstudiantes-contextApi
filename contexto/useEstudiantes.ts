import { useContext } from "react";
import { EstudiantesContexto } from "./EstudiantesContexto";

export function useEstudiantes() {
  const ctx = useContext(EstudiantesContexto);
  if (!ctx) {
    throw new Error("useEstudiantes debe usarse dentro de EstudiantesProveedor");
  }
  return ctx;
}