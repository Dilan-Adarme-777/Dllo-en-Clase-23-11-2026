import { Text, TouchableOpacity, View } from "react-native";

function Boton() {
    return(
        <View>
            <TouchableOpacity style={estilos.boton}>
                <Text>Aumentar</Text>
            </TouchableOpacity>
        </View>
    )
}

const estilos = StyleSheet.create({
    boton:{
        flex: 1,
        backgroundColor: "#c0c0cd",
        borderRadius: 6,
        alignItems: "center", 
        justifyContent: "center"}
})
