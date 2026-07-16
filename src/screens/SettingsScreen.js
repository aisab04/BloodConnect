import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Settings } from "react-native-feather";

const SettingsScreen = () => {
  return (
    <View style={styles.container}>
      <Settings stroke="#8b0000" width={48} height={48} />
      <Text style={styles.title}>Podešavanja</Text>
      <Text style={styles.subtitle}>Uskoro dostupno</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    marginTop: 6,
  },
});

export default SettingsScreen;
