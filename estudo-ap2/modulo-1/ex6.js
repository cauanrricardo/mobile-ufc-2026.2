import { useState } from "react";
import { Text, View, Button, StyleSheet } from "react-native";

function cartao(nome, preco) {
    return (
        <View style=
            {[styles.cartao, preco > 100 ? styles.caro : styles.normal]}
            
    );
}

export default function App() {
    return (
        <View style={styles.container}>
            <Text style={styles.texto}>Exercicio</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    texto: {
        fontSize: 24,
    },
});
