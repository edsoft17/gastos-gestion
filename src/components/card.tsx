import React from "react";
import { StyleSheet, View } from "react-native";

interface Props {
  children: React.ReactNode;
}

const CardComp = ({ children }: Props) => {
  return <View style={styles.container}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderWidth: 0,
    backgroundColor: "white",
    borderRadius: 5,
  },
});

export default CardComp;
