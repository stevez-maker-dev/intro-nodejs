import os from 'os';
import { getMensaje } from './mensaje.js';

console.log("Presentación");
console.log("Nombre: Sebastian Tevez");
console.log("Motivo para aprender backend: Quiero desarrollar aplicaciones completas");

console.log("\nInformación del sistema ");
console.log("Sistema operativo:", os.type());
console.log("Memoria libre:", os.freemem(), "bytes");

console.log("\nMensaje personalizado");
console.log(getMensaje());