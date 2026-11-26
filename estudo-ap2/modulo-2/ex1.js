
import { Text, View, StyleSheet, FlatList } from "react-native";


const produtos = [
    { id: '1', nome: 'Arroz', preco: 25 },
    { id: '2', nome: 'Feijão', preco: 8 },
    { id: '3', nome: 'Macarrão', preco: 5 },
    { id: '4', nome: 'Açúcar', preco: 4 },
    { id: '5', nome: 'Café', preco: 15 },
    { id: '6', nome: 'Leite', preco: 6 },
    { id: '7', nome: 'Óleo', preco: 9 },
    { id: '8', nome: 'Sal', preco: 2 },
    { id: '9', nome: 'Farinha', preco: 7 },
    { id: '10', nome: 'Manteiga', preco: 12 }
];

export default function App() {
    return (
        <View style=
            {styles.container}>
            <FlatList
                data={produtos}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <ProdutoItem item={item} />
                )}
                ItemSeparatorComponent={() => (
                    <View style={styles.separador} />
                )}
                ListEmptyComponent={
                    <Text style={styles.vazio} >
                        Nenhum produto cadastrado.
                    </Text>
                }
            />
        </View>
    );
}

function ProdutoItem({ item }) {
    return (
        <View style={styles.produto} >
            <Text style={styles.texto}> {item.nome}</Text>
            <Text style={styles.texto}> R${item.preco} </Text>
        </View >
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 50
    },
    texto: {
        fontSize: 20,
        padding: 16
    },
    produto: {
        justifyContent: "space-between",
        flexDirection: "row"
    },
    separador: {
        height: 2,
        backgroundColor: "black"
    },
    vazio: {
        fontSize: 20,
        textAlign: "center",
        color: "gray",
        padding: 30
    }
});
