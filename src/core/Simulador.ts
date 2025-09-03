
// Importa la clase base Clima, que representa un evento climático genérico
import { Clima } from "../models/Clima";


// Clase principal que gestiona la simulación de eventos climáticos
export class Simulador {
  // Nombre del simulador
  private nombre: string;
  // Lista de eventos climáticos registrados
  private eventos: Clima[] = [];


  // Constructor que inicializa el simulador con un nombre
  constructor(nombre: string) {
    this.nombre = nombre;
  }


  // Agrega un evento climático a la lista
  agregarEvento(c: Clima): void {
    this.eventos.push(c);
  }


  // Muestra por consola la lista de eventos registrados con su descripción
  listarEventos(): void {
    if (this.eventos.length === 0) {
      console.log("⚠️ No hay eventos registrados.");
      return;
    }
    this.eventos.forEach((e, i) => {
      let descripcion = '';
      // Dependiendo del tipo de evento, genera una descripción específica
      if (e.constructor.name === 'OlaDeCalor') {
        // @ts-ignore
        descripcion = `🚨!!ALERTA!! ☀️ Ola de Calor | Temp. Máx: ${e.getTempMax()}°C | Intensidad: ${e.getIntensidad()} | Duración: ${e.getDuracion()} días`;
      } else if (e.constructor.name === 'Terremoto') {
        // @ts-ignore
        descripcion = `🚨!!ALERTA!! 🌍 Terremoto | Magnitud: ${e.getMagnitudRichter()} Richter | Intensidad: ${e.getIntensidad()} | Duración: ${e.getDuracion()} seg.`;
      } else if (e.constructor.name === 'Tormenta') {
        // @ts-ignore
        descripcion = `🚨!!ALERTA!! 🌩️ Tormenta | Tipo: ${e.getTipo()} | Intensidad: ${e.getIntensidad()} | Duración: ${e.getDuracion()} horas`;
      } else {
        descripcion = `Evento desconocido`;
      }
      // Imprime la descripción del evento
      console.log(`${i + 1}. ${descripcion}`);
    });
  }


  // Elimina un evento de la lista según su índice. Devuelve true si se eliminó correctamente.
  eliminarEventoPorIdx(idx: number): boolean {
    if (idx >= 0 && idx < this.eventos.length) {
      this.eventos.splice(idx, 1);
      return true;
    }
    return false;
  }

  // Ejecuta la simulación de todos los eventos registrados
  ejecutarSimulacion(): void {
    if (this.eventos.length === 0) {
      console.log("⚠️ No hay eventos para simular.");
      return;
    }
    console.log("\n🔮 Ejecutando simulación...");
    // Llama al método simular() de cada evento
    this.eventos.forEach((e) => e.simular());
  }
}
