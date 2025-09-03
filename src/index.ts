// Importa los módulos necesarios para entrada/salida y manejo de procesos
import * as readline from "readline";
import * as process from "process";

// Importa las clases principales del simulador y los eventos climáticos
import { Simulador } from "./core/Simulador";
import { Tormenta } from "./events/Tormenta";
import { Terremoto } from "./events/Terremoto";
import { OlaDeCalor } from "./events/OlaDeCalor";

// Función principal que ejecuta el menú interactivo del simulador
async function main() {
  // Crea la interfaz para leer desde la consola
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  // Instancia el simulador
  const sim = new Simulador("Simulador Climático");

  let salir = false;
  // Bucle principal del menú
  while (!salir) {
    console.log(`
--- 🌎 MENÚ DEL SIMULADOR ---
1. Agregar evento
2. Lista eventos
3. Eliminar evento
4. Ejecutar simulación
5. Salir
`);
    // Espera la opción del usuario
    const opcion = await new Promise<string>((resolve) => rl.question("Elige una opción: ", resolve));

    switch (opcion) {
      case "1": {
        // Submenú para agregar un evento
        console.log("\n1) Tormenta\n2) Terremoto\n3) Ola de Calor");
        const tipo = await new Promise<string>((resolve) => rl.question("Selecciona el tipo de evento: ", resolve));

        if (tipo === "1") {
          // Solicita datos para crear una tormenta
          const int = Number(await new Promise<string>((resolve) => rl.question("Intensidad (1-10): ", resolve)));
          const dur = Number(await new Promise<string>((resolve) => rl.question("Duración (horas): ", resolve)));
          const t = await new Promise<string>((resolve) => rl.question("Tipo de tormenta: ", resolve));
          sim.agregarEvento(new Tormenta(int, dur, t));
        } else if (tipo === "2") {
          // Solicita datos para crear un terremoto
          const int = Number(await new Promise<string>((resolve) => rl.question("Intensidad (1-10): ", resolve)));
          const dur = Number(await new Promise<string>((resolve) => rl.question("Duración (segundos): ", resolve)));
          const mag = Number(await new Promise<string>((resolve) => rl.question("Magnitud Richter: ", resolve)));
          sim.agregarEvento(new Terremoto(int, dur, mag));
        } else if (tipo === "3") {
          // Solicita datos para crear una ola de calor
          const int = Number(await new Promise<string>((resolve) => rl.question("Intensidad (1-10): ", resolve)));
          const dur = Number(await new Promise<string>((resolve) => rl.question("Duración (días): ", resolve)));
          const temp = Number(await new Promise<string>((resolve) => rl.question("Temperatura máxima (°C): ", resolve)));
          sim.agregarEvento(new OlaDeCalor(int, dur, temp));
        }
        break;
      }
      case "2":
        // Lista los eventos registrados
        sim.listarEventos();
        break;
      case "3": {
        // Elimina un evento por su índice
        sim.listarEventos();
        const idx = Number(await new Promise<string>((resolve) => rl.question("Número del evento a eliminar: ", resolve))) - 1;
        if (sim.eliminarEventoPorIdx(idx)) console.log("✅ Evento eliminado.");
        else console.log("❌ Índice inválido.");
        break;
      }
      case "4":
        // Ejecuta la simulación de todos los eventos
        sim.ejecutarSimulacion();
        break;
      case "5":
        // Sale del programa
        salir = true;
        break;
      default:
        // Opción no válida
        console.log("❌ Opción no válida.");
    }
  }

  // Cierra la interfaz de lectura
  rl.close();
}

// Inicia el programa principal
main();
