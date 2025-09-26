import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default function App() {
  const Richard = "Richard Gabriel de Oliveira Garcia";

return (
  <View style={StyleSheet.container}>
    <Text style={StyleSheet.tittle}>Nome: Richard</Text>
    <Text style={styles.texto}>Série: 2o Ano B</Text>
    <Text style={styles.texto}>2025</Text>
{Richard}
<TextInput
style={styles.input}
value={Richard}
editable={false}
/>

<StatusBar style="light" />
</View>
);
}
const styles = StyleSheet.create({ container: {
    flex: 1,
    backgroundColor: '#2c3e50',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  tittle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ecf0f1',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    maxWidth: 300,
    height: 50,
    borderColor: '#3498db',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#ecf0f1',
    color: '#2c3e50',
    fontSize: 18,
  },
});