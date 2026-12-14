import { ref, onValue, get, set, update, remove } from 'firebase/database';
import { db, NODO_PRODUCTOS } from './firebase';

export const STOCK_MINIMO = 5;

const LIMITE_TEXTO = 60;

export function validarProducto(datos, { validarCodigo = true } = {}) {
  const errores = {};

  if (validarCodigo) {
    const codigo = (datos.codigo || '').trim();
    if (!codigo) {
      errores.codigo = 'El código es obligatorio.';
    } else if (!/^[A-Z0-9-]{2,10}$/.test(codigo)) {
      errores.codigo = 'Usa de 2 a 10 letras mayúsculas, números o guiones.';
    }
  }

  const nombre = (datos.nombre || '').trim();
  if (!nombre) errores.nombre = 'El nombre es obligatorio.';
  else if (nombre.length > LIMITE_TEXTO) errores.nombre = `Máximo ${LIMITE_TEXTO} caracteres.`;

  const proveedor = (datos.proveedor || '').trim();
  if (!proveedor) errores.proveedor = 'El proveedor es obligatorio.';
  else if (proveedor.length > LIMITE_TEXTO) errores.proveedor = `Máximo ${LIMITE_TEXTO} caracteres.`;

  const precio = String(datos.precio ?? '').trim();
  if (!precio) errores.precio = 'El precio es obligatorio.';
  else if (!/^\d+(\.\d{1,2})?$/.test(precio)) errores.precio = 'Escribe un número válido, por ejemplo 89 o 89.50.';
  else if (Number(precio) > 1000000) errores.precio = 'El precio es demasiado alto.';

  const unidades = String(datos.unidades ?? '').trim();
  if (!unidades) errores.unidades = 'Las unidades son obligatorias.';
  else if (!/^\d+$/.test(unidades)) errores.unidades = 'Escribe un número entero sin decimales.';
  else if (Number(unidades) > 100000) errores.unidades = 'La cantidad es demasiado alta.';

  return errores;
}

function aFormatoFirebase(datos) {
  return {
    Nombre: datos.nombre.trim(),
    Precio: Number(datos.precio),
    Proveedor: datos.proveedor.trim(),
    Unidades: Number(datos.unidades),
  };
}

// Recuperar
export function escucharProductos(alCambiar, alFallar) {
  const referencia = ref(db, NODO_PRODUCTOS);
  return onValue(
    referencia,
    (snapshot) => {
      const datos = snapshot.val() || {};
      const lista = Object.keys(datos)
        .sort()
        .map((codigo) => ({ codigo, ...datos[codigo] }));
      alCambiar(lista);
    },
    alFallar
  );
}

// Agregar
export async function agregarProducto(datos) {
  const codigo = datos.codigo.trim();
  const referencia = ref(db, `${NODO_PRODUCTOS}/${codigo}`);
  const existente = await get(referencia);
  if (existente.exists()) {
    throw new Error(`Ya existe un producto con el código ${codigo}.`);
  }
  await set(referencia, aFormatoFirebase(datos));
}

// Actualizar
export async function actualizarProducto(codigo, datos) {
  await update(ref(db, `${NODO_PRODUCTOS}/${codigo}`), aFormatoFirebase(datos));
}

// Borrar
export async function eliminarProducto(codigo) {
  await remove(ref(db, `${NODO_PRODUCTOS}/${codigo}`));
}
