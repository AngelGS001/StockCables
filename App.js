import { useEffect, useState } from 'react';
import { BackHandler } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import InventarioScreen from './src/screens/InventarioScreen';
import DetalleScreen from './src/screens/DetalleScreen';
import AgregarScreen from './src/screens/AgregarScreen';

export default function App() {
  const [pantalla, setPantalla] = useState('inventario');
  const [productoActual, setProductoActual] = useState(null);

  const irAInventario = () => {
    setProductoActual(null);
    setPantalla('inventario');
  };

  useEffect(() => {
    const suscripcion = BackHandler.addEventListener('hardwareBackPress', () => {
      if (pantalla !== 'inventario') {
        irAInventario();
        return true;
      }
      return false;
    });
    return () => suscripcion.remove();
  }, [pantalla]);

  return (
    <>
      <StatusBar style="light" />
      {pantalla === 'detalle' && productoActual ? (
        <DetalleScreen producto={productoActual} regresar={irAInventario} />
      ) : pantalla === 'agregar' ? (
        <AgregarScreen regresar={irAInventario} />
      ) : (
        <InventarioScreen
          irADetalle={(producto) => {
            setProductoActual(producto);
            setPantalla('detalle');
          }}
          irAAgregar={() => setPantalla('agregar')}
        />
      )}
    </>
  );
}
