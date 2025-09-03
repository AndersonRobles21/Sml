
// Importa la clase base Clima, que representa un evento climático genérico
import { Clima } from "../models/Clima";


// Clase que representa un evento de ola de calor, hereda de Clima
export class OlaDeCalor extends Clima {
  // Temperatura máxima alcanzada durante la ola de calor
  private tempMax: number;


  // Constructor que inicializa la ola de calor con intensidad, duración y temperatura máxima
  constructor(intensidad: number, duracion: number, tempMax: number) {
    super(intensidad, duracion);
    this.tempMax = tempMax;
  }


  // Devuelve la temperatura máxima
  getTempMax(): number {
    return this.tempMax;
  }

  // Establece la temperatura máxima
  setTempMax(value: number): void {
    this.tempMax = value;
  }

  // Simula el evento mostrando sus características por consola
  simular(): void {
    console.log(
      `☀️ Ola de calor con temperatura máxima de ${this.tempMax}°C, intensidad ${this.getIntensidad()} y duración ${this.getDuracion()} días.`
    );
  }
}
