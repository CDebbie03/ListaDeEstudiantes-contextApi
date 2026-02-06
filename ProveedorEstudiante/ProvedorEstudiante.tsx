import React from "react";
import { EstudiantesProveedor } from "../contexto/EstudiantesContexto";

export function ProveedoresEstudiantes({ children }: { children: React.ReactNode }) {
  return <EstudiantesProveedor>{children}</EstudiantesProveedor>;
}
