import { View, Text, StyleSheet } from 'react-native';

function Mensagem({ mensagem, recebida }) {
  return (
    <View style={[styles.balao, recebida ? styles.recebida : styles.enviada]}>
      <Text>{mensagem}</Text>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <Mensagem mensagem="Oi, tudo bem?" recebida={true} />
      <Mensagem mensagem="Tudo ótimo!" recebida={false} />
      <Mensagem mensagem="E as provas?" recebida={true} />
      <Mensagem mensagem="Estudando bastante." recebida={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 48, gap: 8 },
  balao: { padding: 10, borderRadius: 12, maxWidth: '75%' },
  enviada: { alignSelf: 'flex-end', backgroundColor: '#dcf8c6' },
  recebida: { alignSelf: 'flex-start', backgroundColor: '#eeeeee' },
});
