import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, SafeAreaView } from "react-native";
import Formulario from "./components/Formulario";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>
        Administrador de Citas
        <Text style={styles.tituloBold}> Veterinaria</Text>
      </Text>

      <Formulario 
        modalVisible={modalVisible} 
        setModalVisible={setModalVisible} 
      />

      <Pressable style={styles.btnNuevaCita} onPress={() => setModalVisible(true)}>
        <Text style={styles.btnTextoNuevaCita}>Nueva Cita</Text>
      </Pressable>
      
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 20,
    justifyContent: 'center'
  },
  titulo: {
    textAlign: 'center',
    fontSize: 22,
    color: '#374151',
    marginTop: 20,
  },
  tituloBold: {
    fontWeight: '900',
    color: '#4F46E5',
  },
  btnNuevaCita: {
    backgroundColor: '#4F46E5',
    padding: 15,
    marginTop: 30,
    borderRadius: 10,
  },
  btnTextoNuevaCita: {
    textAlign: 'center',
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    textTransform: 'uppercase',
  }
});