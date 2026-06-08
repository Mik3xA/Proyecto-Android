import React from 'react';
import { Text, SafeAreaView, View, Pressable, StyleSheet, Modal, Platform } from 'react-native';

const InformacionPaciente = ({ paciente, modalPaciente, setModalPaciente, setPaciente }) => {
  return (
    <Modal animationType="slide" visible={modalPaciente}>
      <SafeAreaView style={styles.contenedor}>
        <Text style={styles.titulo}>Informacion <Text style={styles.tituloBold}>Paciente</Text></Text>

        <View>
          <Pressable
            style={styles.btnCerrar}
            onLongPress={() => {
              setModalPaciente(false);
              setPaciente({}); 
            }}
            delayLongPress={Platform.OS === 'web' ? 500 : 3000}
          >
            <Text style={styles.btnCerrarTexto}>X CERRAR</Text>
          </Pressable>
        </View>

        <View style={styles.contenido}>
          <View style={styles.campo}>
            <Text style={styles.label}>Nombre:</Text>
            <Text style={styles.valor}>{paciente.paciente}</Text>
          </View>
          <View style={styles.campo}>
            <Text style={styles.label}>Propietario:</Text>
            <Text style={styles.valor}>{paciente.propietario}</Text>
          </View>
          <View style={styles.campo}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.valor}>{paciente.email}</Text>
          </View>
          <View style={styles.campo}>
            <Text style={styles.label}>Teléfono:</Text>
            <Text style={styles.valor}>{paciente.telefono}</Text>
          </View>
          <View style={styles.campo}>
            <Text style={styles.label}>Fecha Alta:</Text>
            <Text style={styles.valor}>{paciente.fecha}</Text>
          </View>
          <View style={styles.campo}>
            <Text style={styles.label}>Síntomas:</Text>
            <Text style={styles.valor}>{paciente.sintomas}</Text>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  contenedor: { backgroundColor: '#F59E0B', flex: 1 },
  titulo: { fontSize: 30, fontWeight: '600', textAlign: 'center', marginTop: 30, color: '#FFF' },
  tituloBold: { fontWeight: '900' },
  btnCerrar: { marginVertical: 20, backgroundColor: '#D97706', marginHorizontal: 30, padding: 15, borderRadius: 10 },
  btnCerrarTexto: { color: '#FFF', textAlign: 'center', fontWeight: '900', fontSize: 16, textTransform: 'uppercase' },
  contenido: { backgroundColor: '#FFF', marginHorizontal: 30, borderRadius: 10, padding: 20, elevation: 5 },
  campo: { marginBottom: 15 },
  label: { textTransform: 'uppercase', color: '#374151', fontWeight: '600', fontSize: 12 },
  valor: { fontWeight: '700', fontSize: 20, color: '#334155' }
});

export default InformacionPaciente;