import { FlatList, Text, View } from 'react-native';

const frutas = [
  { id: '1', nome: 'Maçã' },
  { id: '2', nome: 'Banana' },
  { id: '3', nome: 'Uva' },
];

export default function App() {
  return (
    <FlatList
      data={frutas}
      style={{ paddingTop: 48, backgroundColor: "#fff" }}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <View style={{ padding: 16, borderBottomWidth: 1 }}>
          <Text>{item.nome}</Text>
        </View>
      )}
    />
  );
}
