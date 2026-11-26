
import { useState } from 'react';
import { Text, View, FlatList, StyleSheet, TextInput, Button } from 'react-native';

const iniciais = [
  { id: '1', titulo: 'Estudar React', concluida: false },
  { id: '2', titulo: 'Praticar props', concluida: false }
];

export default function App() {

  const [tarefas, setTarefas] = useState(iniciais);
  const [texto, setTexto] = useState('');
  const [filtro, setFiltro] = useState('Todas');

  function adicionar() {
    if (texto.trim() === '') return;

    const nova = {
      id: Date.now().toString(),
      titulo: texto.trim(),
      concluida: false
    };

    setTarefas(atuais => [...atuais, nova]);
    setTexto('');
  }

  function remover(id) {
    setTarefas(atuais => atuais.filter(n => n.id !== id));
  }

  function alternar(id) {
    setTarefas(atuais => atuais.map(n => {
      if (n.id === id) {
        return {
          ...n,
          concluida: !n.concluida
        };
      }

      return n;
    }));
  }

  const tarefasFiltradas = tarefas.filter(n => {
    if (filtro === 'Pendentes') {
      return !n.concluida;
    }

    if (filtro === 'Concluídas') {
      return n.concluida;
    }

    return true;
  });

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Minhas tarefas dia 26/11
      </Text>

      <TextInput
        style={styles.input}
        value={texto}
        onChangeText={setTexto}
        placeholder="Digite a tarefa"
      />

      <Button
        title="Adicionar tarefa"
        onPress={adicionar}
      />

      <View style={styles.filtros}>
        <Button
          title="Todas"
          onPress={() => setFiltro('Todas')}
        />

        <Button
          title="Pendentes"
          onPress={() => setFiltro('Pendentes')}
        />

        <Button
          title="Concluídas"
          onPress={() => setFiltro('Concluídas')}
        />
      </View>

      <Text style={styles.resumo}>
        Total: {tarefas.length} |
        Concluídas: {tarefas.filter(n => n.concluida).length}
      </Text>

      <FlatList
        data={tarefasFiltradas}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TarefaItem
            item={item}
            onRemover={remover}
            onAlternar={alternar}
          />
        )}
        ListEmptyComponent={
          <Text>Nenhuma tarefa.</Text>
        }
      />

    </View>
  );
}

function TarefaItem({ item, onRemover, onAlternar }) {
  return (
    <View style={styles.tarefa}>

      <Text style={[
        styles.texto,
        item.concluida && styles.concluida
      ]}>
        {item.titulo}
      </Text>

      <View style={styles.acoes}>
        <Button
          title={item.concluida ? 'Desfazer' : 'Concluir'}
          color="green"
          onPress={() => onAlternar(item.id)}
        />

        <Button
          title="Remover"
          color="red"
          onPress={() => onRemover(item.id)}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 48,
    backgroundColor: 'white'
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20
  },

  tarefa: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: '#ddd',
    gap: 10
  },

  texto: {
    fontSize: 18
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    marginBottom: 16
  },

  concluida: {
    textDecorationLine: 'line-through',
    color: 'gray'
  },

  filtros: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20
  },

  acoes: {
    flexDirection: 'row',
    gap: 10
  },

  resumo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10
  }
});
