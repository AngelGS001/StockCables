import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Boton, Campo, Encabezado, estilos } from '../componentes';
import { agregarProducto, validarProducto } from '../productos';

const VACIO = { codigo: '', nombre: '', precio: '', proveedor: '', unidades: '' };

export default function AgregarScreen({ regresar }) {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  const cambiar = (campo, valor) => {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
    setErrores((anterior) => ({ ...anterior, [campo]: undefined }));
  };

  const guardar = async () => {
    const encontrados = validarProducto(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setGuardando(true);
    try {
      await agregarProducto(datos);
      Alert.alert('Listo', 'El producto se agregó al inventario.');
      regresar();
    } catch (e) {
      Alert.alert('No se pudo agregar', e.message || 'Intenta de nuevo.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={estilos.pantalla}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Encabezado titulo="Agregar producto" alRegresar={regresar} />
      <ScrollView contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled">
        <Campo
          etiqueta="Código"
          placeholder="Ej. AH"
          value={datos.codigo}
          onChangeText={(v) => cambiar('codigo', v.toUpperCase())}
          error={errores.codigo}
          autoCapitalize="characters"
          maxLength={10}
        />
        <Campo
          etiqueta="Nombre"
          placeholder="Ej. Cable HDMI 3 m"
          value={datos.nombre}
          onChangeText={(v) => cambiar('nombre', v)}
          error={errores.nombre}
          maxLength={60}
        />
        <Campo
          etiqueta="Precio"
          placeholder="Ej. 150"
          value={datos.precio}
          onChangeText={(v) => cambiar('precio', v)}
          error={errores.precio}
          keyboardType="decimal-pad"
          maxLength={10}
        />
        <Campo
          etiqueta="Proveedor"
          placeholder="Ej. Accesorios RedPlus"
          value={datos.proveedor}
          onChangeText={(v) => cambiar('proveedor', v)}
          error={errores.proveedor}
          maxLength={60}
        />
        <Campo
          etiqueta="Unidades"
          placeholder="Ej. 20"
          value={datos.unidades}
          onChangeText={(v) => cambiar('unidades', v)}
          error={errores.unidades}
          keyboardType="number-pad"
          maxLength={6}
        />
        <Boton texto={guardando ? 'Guardando…' : 'Guardar producto'} alPresionar={guardar} deshabilitado={guardando} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
