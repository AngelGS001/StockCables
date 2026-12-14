# StockCables

Aplicación móvil de inventario para un pequeño almacén de material de redes (cables, routers, módems y accesorios).

## Funcionalidad (CRUD)

| Acción | Pantalla |
|---|---|
| Agregar | Agregar producto (botón +) |
| Recuperar | Inventario (lista en tiempo real) |
| Actualizar | Detalle del producto (Guardar cambios) |
| Borrar | Detalle del producto (Eliminar producto) |

Los productos con 5 unidades o menos se marcan en rojo.

## Tecnologías

- Expo (React Native) para Android e iOS
- Firebase Realtime Database como servicio en la nube

## Cómo correrla

```
npm install
npx expo start
```

Escanea el código QR con la app Expo Go.

## Generar el APK

```
eas build -p android --profile preview
```

## Seguridad

- Validación de datos en la app (`src/productos.js`).
- Reglas de Firebase que validan cada escritura (`database.rules.json`).
