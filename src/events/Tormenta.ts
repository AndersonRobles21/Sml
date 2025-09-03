
// Importa la clase base Clima, que representa un evento climático genérico
import { Clima } from "../models/Clima";


// Clase que representa un evento de tormenta, hereda de Clima
export class Tormenta extends Clima {
  // Tipo de tormenta (por ejemplo, eléctrica, de lluvia, etc.)
  private tipo: string;


  // Constructor que inicializa la tormenta con intensidad, duración y tipo
  constructor(intensidad: number, duracion: number, tipo: string) {
    super(intensidad, duracion);
    this.tipo = tipo;
  }


  // Devuelve el tipo de tormenta
  getTipo(): string {
    return this.tipo;
  }

  // Establece el tipo de tormenta
  setTipo(value: string): void {
    this.tipo = value;
  }

  // Simula el evento mostrando sus características por consola
  simular(): void {
    console.log(
      `🌩️ Tormenta de tipo ${this.tipo} con intensidad ${this.getIntensidad()} durante ${this.getDuracion()} horas.`
    );
  }
}
