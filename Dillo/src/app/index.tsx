import Boton from "@/components/Boton"
import TarjetaPadre from "@/components/TarjetaPadre"
import { StyleSheet, Text, View } from "react-native"




const inicio = ()=>{
  return(
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>
        App Sena
      </Text>

      <TarjetaPadre>
        <Boton></Boton>
      </TarjetaPadre>
    </View>
  )
}

export default inicio

const estilos = StyleSheet.create({
  titulo:{
    Color: "#fd0909",
    fontSize: 30,
  },
  contenedor:{
    flex: 1,
    alignItems: "center", 
    justifyContent: "center"
  }
})