
// Importa la clase base Clima, que representa un evento climático genérico
import { Clima } from "../models/Clima";


// Clase que representa un evento de terremoto, hereda de Clima
export class Terremoto extends Clima {
  // Magnitud del terremoto en la escala de Richter
  private magnitudRichter: number;


  // Constructor que inicializa el terremoto con intensidad, duración y magnitud
  constructor(intensidad: number, duracion: number, magnitudRichter: number) {
    super(intensidad, duracion);
    this.magnitudRichter = magnitudRichter;
  }


  // Devuelve la magnitud del terremoto
  getMagnitudRichter(): number {
    return this.magnitudRichter;
  }

  // Establece la magnitud del terremoto
  setMagnitudRichter(value: number): void {
    this.magnitudRichter = value;
  }

  // Simula el evento mostrando sus características por consola
  simular(): void {
    console.log(
      `🌍 Terremoto de magnitud ${this.magnitudRichter} Richter con duración ${this.getDuracion()} segundos.`
    );
  }
}
