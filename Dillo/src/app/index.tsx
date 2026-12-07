import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Inicio() {
  const [numero, setNumero] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>App Sena</Text>

      <View style={styles.card}>
        <View style={styles.controles}>
          <TouchableOpacity
            style={styles.boton}
            accessibilityRole="button"
            accessibilityLabel="Restar uno"
            onPress={() => setNumero(numero - 1)}
          >
            <Text style={styles.textoBoton}>-</Text>
          </TouchableOpacity>

          <Text style={styles.cantidadTexto}>{numero}</Text>

          <TouchableOpacity
            style={styles.boton}
            accessibilityRole="button"
            accessibilityLabel="Sumar uno"
            onPress={() => setNumero(numero + 1)}
          >
            <Text style={styles.textoBoton}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f6f4",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#000000",
  },
  card: {
    backgroundColor: "#fff",
    padding: 28,
    borderRadius: 16,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    elevation: 3,
  },
  controles: { flexDirection: "row", alignItems: "center", gap: 24 },
  boton: {
    backgroundColor: "#2e7d32",
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  textoBoton: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  cantidadTexto: {
    minWidth: 72,
    textAlign: "center",
    fontSize: 36,
    fontWeight: "bold",
    color: "#26352a",
  },
});