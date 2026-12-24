import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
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