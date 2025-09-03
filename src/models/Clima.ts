
// Importa la función para generar identificadores únicos universales (UUID)
import { randomUUID } from "node:crypto";


// Clase abstracta base para todos los eventos climáticos
export abstract class Clima {
  // Nivel de intensidad del evento
  protected intensidad: number;
  // Duración del evento (en la unidad que corresponda)
  protected duracion: number;
  // Identificador único del evento
  public readonly ID: string;


  // Constructor que inicializa la intensidad, duración y genera un ID único
  constructor(intensidad: number, duracion: number) {
    this.intensidad = intensidad;
    this.duracion = duracion;
    this.ID = randomUUID();
  }


  // Método abstracto que debe implementar cada subclase para simular el evento
  abstract simular(): void;


  // Devuelve la intensidad del evento
  getIntensidad(): number {
    return this.intensidad;
  }

  // Establece la intensidad del evento
  setIntensidad(value: number): void {
    this.intensidad = value;
  }


  // Devuelve la duración del evento
  getDuracion(): number {
    return this.duracion;
  }

  // Establece la duración del evento
  setDuracion(value: number): void {
    this.duracion = value;
  }
}
