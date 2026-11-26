import { useState } from "react";
import { Text, View, Button, StyleSheet } from "react-native";

export default function App() {
    const [contador, setContador] = useState(0);
    return (
        <View style=
            {styles.container}>
            <Text style=
                {[styles.texto, contador < 0 && { color: "red" }]
                }>{contador}</Text>
            <Button title="+1" onPress={() => setContador(contador + 1)} />
            <Button title="-1" onPress={() => setContador(contador - 1)} />
            <Button title="Zerar" onPress={() => setContador(0)} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 50,
        paddingTop: 30,
        gap: 32,
        justifyContent: "center",
        backgroundColor: "white"
    },
    texto: {
        fontSize: 30,
        fontWeight: "bold"
    }

})