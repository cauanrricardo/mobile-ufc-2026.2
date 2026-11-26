import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useEffect } from 'react';
import { adicionarTarefa, initDB } from './db';

export default function App() {
  useEffect(() => {
    async function iniciarBanco() {
      try {
        const banco = await initDB();

        if (banco) {
          console.log("Banco conectado com sucesso!");

          await adicionarTarefa("Estudar PAA");
          console.log("Tarefa cadastrada com sucesso!");
        }
      } catch (erro) {
        console.log("Erro ao conectar com o banco", erro);
      }
    }
    iniciarBanco();
  }, []);
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#a39292',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
