import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";

const pets = [
//   { 
//     id: "1", 
//     nome: "Luna", 
//     idade: "2 anos", 
//     sexo: "Fêmea", 
//     historia: "Resgatada das ruas, muito dócil.", 
//     imagem: "../img/cachorro.jpg",
//   },
  { 
    id: "2", 
    nome: "Thor", 
    idade: "3 anos", 
    sexo: "Macho", 
    historia: "Brincalhão e adora correr.", 
    imagem:{uri: "https://i.pinimg.com/1200x/d0/36/9e/d0369ed63d70c03550aef3dbca63d109.jpg"} ,
  },
//   { 
//     id: "3", 
//     nome: "Maya", 
//     idade: "1 ano", 
//     sexo: "Fêmea", 
//     historia: "Cheia de energia, ama brincar de bolinha.", 
//     imagem: require("../img/cachorro.jpg"),
//   },
];

export default function ListaPetsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={pets}
        keyExtractor={(item) => item.id}
        numColumns={2} // grade com 2 colunas
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("DetalhesPet", { pet: item })}
          >
            <Image source={item.imagem} style={styles.image} />
            <Text style={styles.nome}>{item.nome}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  row: { justifyContent: "space-between" },
  card: {
    backgroundColor: "#fefefe",
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,
    width: "48%",
    alignItems: "center",
    elevation: 3, // sombra Android
    shadowColor: "#000", // sombra iOS
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  image: { width: "100%", height: 150, borderRadius: 10 },
  nome: { fontSize: 16, marginTop: 8, fontWeight: "bold", color: "#333" },
});
