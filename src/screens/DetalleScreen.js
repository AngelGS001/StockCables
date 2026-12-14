import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Boton, Campo, Encabezado, colores, estilos } from '../componentes';
import { actualizarProducto, eliminarProducto, validarProducto } from '../productos';

export default function DetalleScreen({ producto, regresar }) {
  const [datos, setDatos] = useState({
    nombre: producto.Nombre ?? '',
    precio: String(producto.Precio ?? ''),
    proveedor: producto.Proveedor ?? '',
    unidades: String(producto.Unidades ?? ''),
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  const cambiar = (campo, valor) => {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
    setErrores((anterior) => ({ ...anterior, [campo]: undefined }));
  };

  const ajustarUnidades = (cantidad) => {
    const actual = parseInt(datos.unidades, 10) || 0;
    cambiar('unidades', String(Math.max(0, actual + cantidad)));
  };

  const guardar = async () => {
    const encontrados = validarProducto(datos, { validarCodigo: false });
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setGuardando(true);
    try {
      await actualizarProducto(producto.codigo, datos);
      Alert.alert('Listo', 'Los cambios se guardaron.');
      regresar();
    } catch (e) {
      Alert.alert('Error', 'No se pudieron guardar los cambios. Intenta de nuevo.');
    } finally {
      setGuardando(false);
    }
  };

  const confirmarEliminar = () => {
    Alert.alert(
      'Eliminar producto',
      `¿Seguro que quieres eliminar "${producto.Nombre}"? Esta acción no se puede deshacer.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await eliminarProducto(producto.codigo);
              regresar();
            } catch (e) {
              Alert.alert('Error', 'No se pudo eliminar el producto.');
            }
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={estilos.pantalla}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Encabezado titulo="Detalle del producto" alRegresar={regresar} />
      <ScrollView contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled">
        <Text style={propios.codigo}>Código: {producto.codigo}</Text>

        <Campo
          etiqueta="Nombre"
          value={datos.nombre}
          onChangeText={(v) => cambiar('nombre', v)}
          error={errores.nombre}
          maxLength={60}
        />
        <Campo
          etiqueta="Precio"
          value={datos.precio}
          onChangeText={(v) => cambiar('precio', v)}
          error={errores.precio}
          keyboardType="decimal-pad"
          maxLength={10}
        />
        <Campo
          etiqueta="Proveedor"
          value={datos.proveedor}
          onChangeText={(v) => cambiar('proveedor', v)}
          error={errores.proveedor}
          maxLength={60}
        />

        <Text style={estilos.etiqueta}>Unidades</Text>
        <View style={propios.filaUnidades}>
          <Pressable style={propios.botonCantidad} onPress={() => ajustarUnidades(-1)}>
            <Text style={propios.textoCantidad}>−</Text>
          </Pressable>
          <View style={{ flex: 1, marginHorizontal: 10 }}>
            <Campo
              etiqueta=""
              value={datos.unidades}
              onChangeText={(v) => cambiar('unidades', v)}
              error={errores.unidades}
              keyboardType="number-pad"
              maxLength={6}
              textAlign="center"
            />
          </View>
          <Pressable style={propios.botonCantidad} onPress={() => ajustarUnidades(1)}>
            <Text style={propios.textoCantidad}>+</Text>
          </Pressable>
        </View>

        <Boton texto={guardando ? 'Guardando…' : 'Guardar cambios'} alPresionar={guardar} deshabilitado={guardando} />
        <Boton texto="Eliminar producto" tipo="peligro" alPresionar={confirmarEliminar} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const propios = StyleSheet.create({
  codigo: { fontSize: 15, fontWeight: '600', color: colores.textoSuave, marginBottom: 14 },
  filaUnidades: { flexDirection: 'row', alignItems: 'flex-start' },
  botonCantidad: {
    width: 48,
    height: 46,
    borderRadius: 8,
    backgroundColor: colores.primario,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoCantidad: { color: '#FFFFFF', fontSize: 24, fontWeight: '600' },
});
