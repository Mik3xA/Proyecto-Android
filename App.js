import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, SafeAreaView, View, FlatList } from "react-native";
import Formulario from "./components/Formulario";
import Paciente from "./components/Paciente";
import InformacionPaciente from "./components/InformacionPaciente";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [pacientes, setPacientes] = useState([]);
  const [paciente, setPaciente] = useState({});
  const [modalPaciente, setModalPaciente] = useState(false);

  const cerrarModal = () => {
    setModalVisible(false);
    setPaciente({});
  };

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
        
        {pacientes.length === 0 ? (
          <Text style={styles.noPacientes}>No hay pacientes aún</Text>
        ) : (
          <FlatList 
            data={pacientes}
            style={styles.listado}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Paciente 
                item={item}
                setModalVisible={setModalVisible}
                setPaciente={setPaciente}
                setModalPaciente={setModalPaciente}
              />
            )}
          />
        )}
      </View>

      <Formulario 
        modalVisible={modalVisible}
        cerrarModal={cerrarModal}
        pacientes={pacientes}
        setPacientes={setPacientes}
        paciente={paciente}
      />

      <InformacionPaciente 
        paciente={paciente}
        setPaciente={setPaciente}
        modalPaciente={modalPaciente}
        setModalPaciente={setModalPaciente}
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
    textAlign: 'center',
  },
  btnNuevaCita: {
    backgroundColor: '#5846c4',
    paddingVertical: 15,
    paddingHorizontal: 40,
    marginTop: 40,
    marginBottom: 30,
    borderRadius: 10,
    width: '100%',
  },
  btnTextoNuevaCita: {
    textAlign: 'center',
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  noPacientes: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '600',
    color: '#374151'
  },
  listado: {
    width: '100%',
    marginTop: 20,
  }
});