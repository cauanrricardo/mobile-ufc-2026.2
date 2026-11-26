import { Text, View, Button, StyleSheet, TextInput } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Inicio" component={Inicio} />
        <Stack.Screen name="Perfil" component={Perfil} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function Inicio({ navigation }) {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Cadastro de aluno</Text>

      <TextInput style={styles.input}
        value={nome}
        placeholder='Digite o nome'
        onChangeText={setNome}
      />

      <TextInput style={styles.input}
        value={idade}
        placeholder='digite sua idade'
        onChangeText={setIdade}
      />
      <Button
        title='Ver perfil'
        onPress={() => navigation.navigate('Perfil', {
          nome: nome,
          idade: idade
        })}
      />
    </View>
  );
}


function Perfil({ navigation, route }) {

  const { nome, idade } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.texto}> Perfil do aluno</Text>
      <Text> Nome: {nome}</Text>
      <Text>Idade: {idade}</Text>




      <Button
        title='Voltar'
        onPress={() => navigation.goBack()}

      />



    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: 'white'
  },
  texto: {
    fontSize: 24
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16
  },
});
