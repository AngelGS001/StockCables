import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyCOUtpUF-jQ4KljsIrmxYhU6k-S_TeDV_4',
  authDomain: 'almacen-cablesredes.firebaseapp.com',
  databaseURL: 'https://almacen-cablesredes-default-rtdb.firebaseio.com',
  projectId: 'almacen-cablesredes',
  storageBucket: 'almacen-cablesredes.firebasestorage.app',
  messagingSenderId: '602533633519',
  appId: '1:602533633519:web:6a354ebc4d8adef1bdea1a',
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);

export const NODO_PRODUCTOS = 'Productos';
