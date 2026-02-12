import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import Header from './components/Header';
import NuevoPresupuesto from './components/NuevoPresupuesto';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Header />
      </View>
      <View style={styles.contenido}>
        <NuevoPresupuesto />
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: "#3b82f6",
    paddingBottom: 20,
  },
  contenido: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: -20,
  }
});