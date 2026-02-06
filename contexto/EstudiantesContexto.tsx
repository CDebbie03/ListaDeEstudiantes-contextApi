import React, { createContext, useEffect, useState } from "react";
import type { Estudiante } from "../models/Estudiante";

export type EstudiantesContextoTipo = {
  estudiantes: Estudiante[];
  agregarEstudiante: (nombre: string) => void;
};

export const EstudiantesContexto = createContext<EstudiantesContextoTipo | null>(null);

const estudiantesIniciales: Estudiante[] = [
  { id: "1", name: "Juan" },
  { id: "2", name: "María" },
  { id: "3", name: "Carlos" },
  { id: "4", name: "Ana" },
  { id: "5", name: "Pedro" },
  { id: "6", name: "Sofía" },
  { id: "7", name: "Luis" },
  { id: "8", name: "Valeria" },
  { id: "9", name: "Miguel" },
  { id: "10", name: "Lucía" },
];

export function EstudiantesProveedor({ children }: { children: React.ReactNode }) {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>(estudiantesIniciales);


  useEffect(() => {
    const id = setTimeout(() => {
      setEstudiantes((prev) => [...prev]); 
    }, 5000);

    return () => clearTimeout(id);
  }, [estudiantes.length]);

  function agregarEstudiante(nombre: string) {
    const nuevo: Estudiante = { id: Date.now().toString(), name: nombre };
    setEstudiantes((prev) => [...prev, nuevo]);
  }

  return (
    <EstudiantesContexto.Provider value={{ estudiantes, agregarEstudiante }}>
      {children}
    </EstudiantesContexto.Provider>
  );
}

