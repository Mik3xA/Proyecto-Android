import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, ScrollView, Alert, Pressable } from 'react-native';
import Header from './components/Header';
import NuevoPresupuesto from './components/NuevoPresupuesto';
import ControlPresupuesto from './components/ControlPresupuesto';
import FormularioGasto from './components/FormularioGasto';
import ListadoGastos from './components/ListadoGastos';
import Filtro from './components/Filtro';

export default function App() {
  const [presupuesto, setPresupuesto] = useState(0);
  const [isValidPresupuesto, setIsValidPresupuesto] = useState(false);
  const [gastos, setGastos] = useState([]); 
  const [modal, setModal] = useState(false);
  const [filtro, setFiltro] = useState('');
  const [gastosFiltrados, setGastosFiltrados] = useState([]);

  useEffect(() => {
    if (filtro === '') {
      setGastosFiltrados([]);
    } else {
      const filtrados = gastos.filter(gasto => gasto.categoria === filtro);
      setGastosFiltrados(filtrados);
    }
  }, [filtro, gastos]);

  const handlePresupuesto = (cantidad) => {
    if (Number(cantidad) > 0) {
      setPresupuesto(Number(cantidad));
      setIsValidPresupuesto(true);
    } else {
      Alert.alert('Error', 'El Presupuesto no puede ser 0 o menor');
    }
  };

  const handleGasto = (gasto) => {
    if ([gasto.nombre, gasto.cantidad, gasto.categoria].includes('')) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    // Agregamos el gasto con ID y Fecha únicos
    setGastos([...gastos, { ...gasto, id: Date.now(), fecha: Date.now() }]);
    setModal(false); // Cerramos el formulario
  };

  const reiniciarApp = () => {
    setPresupuesto(0);
    setIsValidPresupuesto(false);
    setGastos([]);
    setFiltro('');
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Header />
          {isValidPresupuesto ? (
            <ControlPresupuesto 
              presupuesto={presupuesto} 
              gastos={gastos} 
              reiniciarApp={reiniciarApp}
            />
          ) : (
            <NuevoPresupuesto 
              handlePresupuesto={handlePresupuesto}
            />
          )}
        </View>

        {isValidPresupuesto && (
          <View style={styles.seccionInferior}>
            <Filtro 
              filtro={filtro}
              setFiltro={setFiltro}
            />
            {/* Aquí pasamos los gastos correctos (filtrados o todos) */}
            <ListadoGastos 
              gastos={filtro ? gastosFiltrados : gastos} 
              filtro={filtro}
            />
          </View>
        )}
      </ScrollView>

      {modal && (
        <FormularioGasto 
          setModal={setModal} 
          handleGasto={handleGasto}
        />
      )}

      {isValidPresupuesto && !modal && (
        <Pressable style={styles.fab} onPress={() => setModal(true)}>
          <View style={styles.fabIcon}>
            <View style={styles.plusVertical} />
            <View style={styles.plusHorizontal} />
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: "#3b82f6", paddingBottom: 40 },
  seccionInferior: { marginTop: 20 },
  fab: {
    position: 'absolute', bottom: 40, right: 30,
    backgroundColor: '#3b82f6', width: 60, height: 60,
    borderRadius: 30, justifyContent: 'center', alignItems: 'center',
    elevation: 10
  },
  fabIcon: { width: 30, height: 30, justifyContent: 'center', alignItems: 'center' },
  plusVertical: { position: 'absolute', backgroundColor: '#FFF', width: 4, height: 24, borderRadius: 2 },
  plusHorizontal: { position: 'absolute', backgroundColor: '#FFF', width: 24, height: 4, borderRadius: 2 }
});