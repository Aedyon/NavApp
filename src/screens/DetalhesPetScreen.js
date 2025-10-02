import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

export default function DetalhesPetScreen({ route }) {
  const { pet } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={pet.imagem} style={styles.image} />
      <Text style={styles.nome}>{pet.nome}</Text>
      <Text style={styles.info}>🐶 Idade: {pet.idade}</Text>
      <Text style={styles.info}>⚧ Sexo: {pet.sexo}</Text>
      <Text style={styles.historia}>{pet.historia}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center", backgroundColor: "#fff" },
  image: { width: "100%", height: 300, borderRadius: 12, marginBottom: 20 },
  nome: { fontSize: 28, fontWeight: "bold", marginBottom: 10, color: "#222" },
  info: { fontSize: 18, marginBottom: 5, color: "#444" },
  historia: { fontSize: 16, marginTop: 15, textAlign: "center", color: "#555" },
});
