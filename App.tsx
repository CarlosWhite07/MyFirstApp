import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.texto}>
        Digite aqui em baixo:
      </Text>

      <TextInput
        style={styles.input}
        placeholder="..."
      />

      <View style={styles.botao}>
        <Button 
          title="Salvar" 
          color="#FF2900"
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000",
    padding: 20,
  },

  texto: {
    fontSize: 28,
    color: "#FF2900",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#C7C7C7",
    width: "100%",
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    textAlign: "center",
  },

  botao: {
    width: "50%",
  }
});
