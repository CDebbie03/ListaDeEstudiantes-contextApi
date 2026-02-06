import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

// Importamos la función global para agregar estudiantes.
import { useEstudiantes } from "../contexto/useEstudiantes";


export function FormularioEstudiante() {
  const [nombre, setNombre] = useState("");

  const { agregarEstudiante } = useEstudiantes();

  function manejarAgregar() {

    if (nombre.trim().length === 0) {
      Alert.alert("Error", "Por favor escribe un nombre.");
      return;
    }

    agregarEstudiante(nombre.trim()); // Llamamos a la función global que agrega al arreglo global.

    setNombre("");
  }

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Agregar Estudiante</Text>

      <TextInput
        style={estilos.input}
        placeholder="Escribe el nombre..."
        value={nombre} 
        onChangeText={setNombre} 
      />

      <Button title="Agregar" onPress={manejarAgregar} />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { marginTop: 12 },
  titulo: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
});
