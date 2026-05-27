import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function App() {
  const filmes = [
    {
      id: '1',
      nome: 'Vingadores',
      nota: 9,
      categoria: 'Ação',
      imagem: 'https://picsum.photos/200',
    },
    {
      id: '2',
      nome: 'Toy Story',
      nota: 7,
      categoria: 'Animação',
      imagem: 'https://picsum.photos/201',
    },
    {
      id: '3',
      nome: 'Batman',
      nota: 8.5,
      categoria: 'Ação',
      imagem: 'https://picsum.photos/202',
    },
    {
      id: '4',
      nome: 'Titanic',
      nota: 6,
      categoria: 'Romance',
      imagem: 'https://picsum.photos/203',
    },
  ];

  const [categoriaSelecionada, setCategoriaSelecionada] =
    useState('Todos');

  const filmesFiltrados =
    categoriaSelecionada === 'Todos'
      ? filmes
      : filmes.filter(
          filme => filme.categoria === categoriaSelecionada
        );

  return (
    <View style={styles.container}>
      <View style={styles.filtros}>
        {['Todos', 'Ação', 'Animação', 'Romance'].map(cat => (
          <TouchableOpacity
            key={cat}
            style={styles.botao}
            onPress={() => setCategoriaSelecionada(cat)}
          >
            <Text style={styles.textoBotao}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filmesFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.card,
              item.nota > 8 && styles.destaque,
            ]}
          >
            <Image
              source={{ uri: item.imagem }}
              style={styles.imagem}
            />

            <Text style={styles.nome}>{item.nome}</Text>
            <Text>Nota: {item.nota}</Text>
            <Text>Categoria: {item.categoria}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
    padding: 10,
  },
  filtros: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  botao: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#fff',
  },
  card: {
    backgroundColor: '#ddd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  destaque: {
    borderWidth: 3,
    borderColor: 'gold',
  },
  imagem: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});