import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>
        My name is Carlos, vulgo amor da Adriana
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Meu primeiro amor"
      />

      <Button title="Salvar" />

    </View>
  );
}

const styles = StyleSheet.create({
  texto: {
    fontSize: 30,
    color: '#FF2900',
    textAlign: 'center',
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000", 
  },

  input: {
    backgroundColor: "#C7C7C7",
    textAlign: "center",
    width: "60%",
    borderRadius: 4,
    
  }
});
