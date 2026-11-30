tarjeta padre
import { Background } from "expo-router/build/react-navigation/index.js";
import { View, Text, StyleSheet } from "react-native";


function TarjetaPadre (){
    return(
        <View style={estilos.contenedor}>
            <Text style={estilos.titulo}>Nombre producto</Text>
            <Text style={estilos.valores}>Valor Unitario</Text>
            <Text style={estilos.valores}>Valor Total</Text>
        </View>
    )
}

const estilos = StyleSheet.create({
    contenedor:{
        //flex: 1,
        backgroundColor: "#c0c0cd",
        borderRadius: 6,
        alignItems: "center", 
        justifyContent: "center"}
    ,
    valores :{
        color: "#0f0fed",
        fontSize: 20
    },
    titulo :{
        color: "#ed0f0f",
        fontSize: 30
    }
})
