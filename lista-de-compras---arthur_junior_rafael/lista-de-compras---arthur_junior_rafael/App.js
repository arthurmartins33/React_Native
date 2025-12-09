import React from 'react';
import { Text, SafeAreaView, StyleSheet, FlatList, View, Image } from 'react-native';

export default function App() {
  const dados = [
    { id: "1", nome: "Arroz", imagem: require('./imagens/Arroz.jpg') },
    { id: "2", nome: "Feijão", imagem: require('./imagens/Feijao.jpg') },
    { id: "3", nome: "Óleo", imagem: require('./imagens/Oleo.jpg') },
    { id: "4", nome: "Macarrão", imagem: require('./imagens/Macarrao.jpg') },
    { id: "5", nome: "Molho", imagem: require('./imagens/MOLHO.jpg') },
    { id: "6", nome: "Ovos", imagem: require('./imagens/Ovos.jpg') },
  ];

  const renderizar = ({ item }) => (
    <View style={styles.item}>
      <Image source={item.imagem} style={styles.imagem} resizeMode="contain" />
      <Text style={styles.txt}>{item.nome}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.paragraph}> Lista de Compras</Text>
      <FlatList
        data={dados}
        keyExtractor={(item) => item.id}
        renderItem={renderizar}
        contentContainerStyle={styles.lista}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    backgroundColor: '#f5f7fa',
    paddingHorizontal: 16,
  },
  paragraph: {
    marginVertical: 24,
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
    fontFamily: 'Arial',  
  },
  lista: {
    paddingBottom: 16,
  },
  item: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  txt: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
    color: '#34495e',
  },
  imagem: {
    width: 160,
    height: 160,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    marginBottom: 5,
  },
});
