import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text } from "react-native";

import { ProveedoresEstudiantes } from "./ProveedorEstudiante/ProvedorEstudiante";
import { FormularioEstudiante } from "./componentes/FormularioEstudiantes";
import { ListaEstudiantes } from "./componentes/listaEstudiantes";

export default function App() {
  return (
    <ProveedoresEstudiantes>
      <SafeAreaView style={estilos.contenedor}>
        <ScrollView contentContainerStyle={estilos.scroll}>
          <Text style={estilos.tituloGeneral}>Context API + Hooks</Text>
          <FormularioEstudiante />
          <ListaEstudiantes />
        </ScrollView>
      </SafeAreaView>
    </ProveedoresEstudiantes>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: "#fff" },
  scroll: { padding: 16 },
  tituloGeneral: { fontSize: 22, fontWeight: "800", marginBottom: 8 },
});

