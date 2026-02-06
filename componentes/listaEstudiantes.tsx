import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { useEstudiantes } from "../contexto/useEstudiantes";

export function ListaEstudiantes() {
  const { estudiantes } = useEstudiantes();

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Lista de Estudiantes</Text>

      {/* FlatList para listas largas */}
      <FlatList
        data={estudiantes} 
        keyExtractor={(item) => item.id} 
        renderItem={({ item, index }) => (
          <View style={estilos.fila}>
            <Text style={estilos.texto}>
              {index + 1}. {item.name}
            </Text>
          </View>
        )}
      />

      {/* Efecto de 5 segundos */}
      <Text style={estilos.pista}>
        Tip: Después de 5 segundos se actualiza la lista automáticamente.
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { marginTop: 12 },
  titulo: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  fila: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: "#f9d5ee",
  },
  texto: { fontSize: 14 },
  pista: { marginTop: 6, fontSize: 12, color: "#555" },
});
