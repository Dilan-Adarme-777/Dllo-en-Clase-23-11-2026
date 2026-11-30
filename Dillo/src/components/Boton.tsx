import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  texto: string;
  onPress: () => void;
};

function Boton({ texto, onPress }: Props) {
  return (
    <TouchableOpacity style={estilos.boton} onPress={onPress}>
      <Text style={estilos.textoBoton}>{texto}</Text>
    </TouchableOpacity>
  );
}

export default Boton;

const estilos = StyleSheet.create({
  boton: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  textoBoton: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});