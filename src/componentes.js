import { Platform, Pressable, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';

export const colores = {
  primario: '#1F4E79',
  fondo: '#F4F6F8',
  tarjeta: '#FFFFFF',
  texto: '#1B1B1B',
  textoSuave: '#5F6B76',
  borde: '#D5DBE1',
  rojo: '#C62828',
  rojoFondo: '#FDECEA',
  verde: '#2E7D32',
};

const ALTO_BARRA = Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 44;

export function Encabezado({ titulo, alRegresar }) {
  return (
    <View style={estilos.encabezado}>
      {alRegresar ? (
        <Pressable onPress={alRegresar} hitSlop={12} style={estilos.botonRegresar}>
          <Text style={estilos.flecha}>←</Text>
        </Pressable>
      ) : null}
      <Text style={estilos.tituloEncabezado}>{titulo}</Text>
    </View>
  );
}

export function Campo({ etiqueta, error, ...props }) {
  return (
    <View style={estilos.campo}>
      {etiqueta ? <Text style={estilos.etiqueta}>{etiqueta}</Text> : null}
      <TextInput
        style={[estilos.input, error && estilos.inputError]}
        placeholderTextColor="#9AA5B1"
        {...props}
      />
      {error ? <Text style={estilos.textoError}>{error}</Text> : null}
    </View>
  );
}

export function Boton({ texto, alPresionar, tipo = 'primario', deshabilitado }) {
  const fondo = tipo === 'peligro' ? colores.rojo : colores.primario;
  return (
    <Pressable
      onPress={alPresionar}
      disabled={deshabilitado}
      style={({ pressed }) => [
        estilos.boton,
        { backgroundColor: fondo, opacity: deshabilitado ? 0.5 : pressed ? 0.8 : 1 },
      ]}
    >
      <Text style={estilos.textoBoton}>{texto}</Text>
    </Pressable>
  );
}

export const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  encabezado: {
    backgroundColor: colores.primario,
    paddingTop: ALTO_BARRA + 12,
    paddingBottom: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  botonRegresar: { marginRight: 12 },
  flecha: { color: '#FFFFFF', fontSize: 24, fontWeight: '600' },
  tituloEncabezado: { color: '#FFFFFF', fontSize: 20, fontWeight: '600' },
  contenido: { padding: 16, paddingBottom: 40 },
  campo: { marginBottom: 14 },
  etiqueta: { fontSize: 14, color: colores.textoSuave, marginBottom: 6 },
  input: {
    backgroundColor: colores.tarjeta,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colores.texto,
  },
  inputError: { borderColor: colores.rojo },
  textoError: { color: colores.rojo, fontSize: 13, marginTop: 4 },
  boton: { borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  textoBoton: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
