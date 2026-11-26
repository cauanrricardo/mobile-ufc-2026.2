import { Text, View, Button, StyleSheet } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function Inicio({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Bem-vindo, aluno!</Text>

      <Button
        title='Ver perfil'
        onPress={() => navigation.navigate('Perfil', {
          nome: "Cauan",
          idade: 21
        })}
      />
    </View>
  );
}

function Perfil({ navigation, route }) {
  const { nome, idade } = route.params
  return (
    <View style={styles.container}>
      <Text>Meu perfil</Text>
      <Text>Nome: {nome}</Text>
      <Text>Idade: {idade}</Text>
      <Button
        title='Voltar'
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Inicio"
          component={Inicio}
        />

        <Stack.Screen
          name="Perfil"
          component={Perfil}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: 'white'
  }
});