import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, SafeAreaView, View } from "react-native";
import Formulario from "./components/Formulario";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [paciente,setPaciente]=useState({});
  const [pacientes,setPacientes]=useState([]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contenido}>
        <Text style={styles.titulo}>
          Administrador de citas
          <Text style={styles.tituloBold}> Veterinaria</Text>
        </Text>

        <Pressable 
          style={styles.btnNuevaCita} 
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.btnTextoNuevaCita}>Nueva cita</Text>
        </Pressable>
      </View>

      <Formulario 
        modalVisible={modalVisible} 
        setModalVisible={setModalVisible} 
      />
      
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  contenido: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 60,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 28,
    color: '#374151',
    marginBottom: 10,
  },
  tituloBold: {
    fontWeight: '900',
    color: '#4F46E5',
    display: 'block',
    textAlign: 'center',
  },
  btnNuevaCita: {
    backgroundColor: '#5846c4',
    paddingVertical: 15,
    paddingHorizontal: 40,
    marginTop: 40,
    borderRadius: 10,
    width: '100%',
  },
  btnTextoNuevaCita: {
    textAlign: 'center',
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  }
});