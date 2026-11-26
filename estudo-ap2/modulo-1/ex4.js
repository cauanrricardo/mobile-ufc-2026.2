import { View, StyleSheet } from 'react-native';

export default function App() {
    return (
        <View style={styles.container}>
            <View style={styles.linha}>
                <View style={[styles.caixa, { backgroundColor: 'red' }]} />
                <View style={[styles.caixa, { backgroundColor: 'green' }]} />
                <View style={[styles.caixa, { backgroundColor: 'blue' }]} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        paddingTop: 48,
        justifyContent: 'center',
    },
    linha: {
        flexDirection: 'row',
        gap: 16,
    },
    caixa: {
        flex: 1,
        height: 120,
        borderRadius: 8,
    },
});