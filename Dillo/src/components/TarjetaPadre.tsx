import Boton from "@/components/Boton";
import TarjetaPadre from "@/components/TarjetaPadre";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const PRECIO = 18000;

const Inicio = () => {
  const [cantidad, setCantidad] = useState(0);

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>App Sena</Text>

      <TarjetaPadre
        nombre="Hamburguesa"
        precio={PRECIO}
        total={cantidad * PRECIO}
      >
        <View style={estilos.controles}>
          <Boton texto="-" onPress={() => setCantidad(Math.max(0, cantidad - 1))} />
          <Text style={estilos.cantidadTexto}>{cantidad}</Text>
          <Boton texto="+" onPress={() => setCantidad(cantidad + 1)} />
        </View>
      </TarjetaPadre>
    </View>
  );
};

export default Inicio;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  titulo: { color: "#fd0909", fontSize: 30, marginBottom: 20 },
  controles: { flexDirection: "row", alignItems: "center", gap: 15 },
  cantidadTexto: { fontSize: 18, fontWeight: "bold", marginHorizontal: 10 },
});