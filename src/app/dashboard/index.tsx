import CardComp from "@/components/card";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

const DATA = [
  { id: "1", title: "First" },
  { id: "2", title: "Second" },
  { id: "3", title: "Third" },
  { id: "4", title: "Fourth" },
];

const DashboardScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Hola, Edward</Text>
      <Text>Diciembre 2026</Text>
      <CardComp>
        <Text>Saldo disponible del mes</Text>
        <Text>S/ 420.50</Text>
      </CardComp>
      <CardComp>
        <Text>Gatos por categoría</Text>
        <Text>S/ 579.50</Text>
      </CardComp>
      <Text>últimos 5 gastos</Text>
      <Text>Diciembre</Text>
      <CardComp>
        <FlatList
          data={DATA}
          renderItem={({ item }) => <Text>{item.title}</Text>}
          keyExtractor={(item) => item.id}
        />
      </CardComp>
      <Pressable style={styles.floatingButton}>
        <Text style={{ color: "#ffffff", fontSize: 24 }}>+</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f7faf5",
    flex: 1,
    padding: 16,
    paddingTop: 32,
    gap: 16,
  },
  floatingButton: {
    position: "absolute",
    backgroundColor: "#006342",
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
    bottom: 10,
    right: 10,
  },
});

export default DashboardScreen;
