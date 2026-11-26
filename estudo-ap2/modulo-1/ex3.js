import { useState } from "react";
import { Text, View, Button, StyleSheet, TextInput } from "react-native";

export default function App() {
    const [texto, setTexto] = useState('');
    return (
        <View style=
            {styles.container}>
            <TextInput
                value={texto}
                onChangeText={setTexto}
                placeholder="Digite aqui..."
                style={styles.campo}
            />
            <Text style=
                {styles.texto}> Você digitou: {texto}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        gap: 40,
        alignItems: "center",
        justifyContent: "center",
    },
    campo: {
        fontWeight: "bold",
        borderWidth: 3,
        fontSize: 20,
        borderRadius: 2,
        borderColor: "blue",
        padding: 12
    },
    texto: {
        fontSize: 20,
    },
});
