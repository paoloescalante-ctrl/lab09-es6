import estudiantes, { curso } from "./datos.js";
import reporte from "./calculos.js";

const nuevo = { ...estudiantes[0], nombre: "Ana María" };
const todos = [...estudiantes, nuevo];

console.log(`Curso: ${curso}`);
todos.forEach(estudiante => console.log(reporte(estudiante)));

document.querySelector("#titulo").textContent = `Curso: ${curso}`;
const lista = document.querySelector("#reportes");
todos.forEach(estudiante => {
  lista.innerHTML += `<li>${reporte(estudiante)}</li>`;
});