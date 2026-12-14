import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Encabezado, colores, estilos } from '../componentes';
import { STOCK_MINIMO, escucharProductos } from '../productos';

export default function InventarioScreen({ irADetalle, irAAgregar }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const dejarDeEscuchar = escucharProductos(
      (lista) => {
        setProductos(lista);
        setCargando(false);
        setError('');
      },
      () => {
        setCargando(false);
        setError('No se pudo conectar con la base de datos. Revisa tu conexión a internet.');
      }
    );
    return dejarDeEscuchar;
  }, []);

  const pocasUnidades = productos.filter((p) => Number(p.Unidades) <= STOCK_MINIMO).length;

  return (
    <View style={estilos.pantalla}>
      <Encabezado titulo="StockCables" />

      {cargando ? (
        <ActivityIndicator size="large" color={colores.primario} style={{ marginTop: 40 }} />
      ) : error ? (
        <Text style={propios.mensaje}>{error}</Text>
      ) : (
        <FlatList
          data={productos}
          keyExtractor={(item) => item.codigo}
          contentContainerStyle={estilos.contenido}
          ListHeaderComponent={
            <Text style={propios.resumen}>
              {productos.length} productos · {pocasUnidades} con pocas unidades
            </Text>
          }
          ListEmptyComponent={<Text style={propios.mensaje}>No hay productos registrados.</Text>}
          renderItem={({ item }) => {
            const bajo = Number(item.Unidades) <= STOCK_MINIMO;
            return (
              <Pressable
                onPress={() => irADetalle(item)}
                style={({ pressed }) => [
                  propios.tarjeta,
                  bajo && propios.tarjetaBaja,
                  pressed && { opacity: 0.7 },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={propios.codigo}>{item.codigo}</Text>
                  <Text style={propios.nombre}>{item.Nombre}</Text>
                  <Text style={propios.proveedor}>{item.Proveedor}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[propios.unidades, bajo && { color: colores.rojo }]}>
                    {item.Unidades}
                  </Text>
                  <Text style={[propios.etiquetaUnidades, bajo && { color: colores.rojo }]}>
                    {bajo ? 'pocas unidades' : 'unidades'}
                  </Text>
                </View>
              </Pressable>
            );
          }}
        />
      )}

      <Pressable onPress={irAAgregar} style={propios.botonAgregar}>
        <Text style={propios.mas}>+</Text>
      </Pressable>
    </View>
  );
}

const propios = StyleSheet.create({
  resumen: { color: colores.textoSuave, marginBottom: 12 },
  mensaje: { textAlign: 'center', color: colores.textoSuave, marginTop: 40, paddingHorizontal: 24 },
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colores.borde,
  },
  tarjetaBaja: { backgroundColor: colores.rojoFondo, borderColor: colores.rojo },
  codigo: { fontSize: 12, color: colores.textoSuave, fontWeight: '600' },
  nombre: { fontSize: 16, color: colores.texto, fontWeight: '600', marginTop: 2 },
  proveedor: { fontSize: 13, color: colores.textoSuave, marginTop: 2 },
  unidades: { fontSize: 22, fontWeight: '700', color: colores.verde },
  etiquetaUnidades: { fontSize: 12, color: colores.textoSuave },
  botonAgregar: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colores.primario,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  mas: { color: '#FFFFFF', fontSize: 32, lineHeight: 34 },
});
