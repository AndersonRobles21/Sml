

## 1. ¿Qué es TypeScript y en qué se diferencia de JavaScript?
TypeScript es un **superset de JavaScript** que añade tipado estático.  
La diferencia principal es que **JS no requiere tipos**, mientras que en TS podemos definirlos (number, string, boolean, etc.).  
Ejemplo:
```ts
let nombre: string = "Andrey"; // TS con tipo
let edad = 19; // JS también funciona, pero sin control de tipos
```

---

## 2. ¿Qué ventajas ofrece TypeScript para trabajar con POO?
- Tipado estático (menos errores en tiempo de ejecución).
- Soporte nativo a **clases, interfaces y herencia**.
- Mejor autocompletado e integración con VS Code.

---

## 3. ¿Qué son los modificadores de acceso (public, private, protected)?
- **public**: accesible desde cualquier lugar.  
- **private**: solo accesible dentro de la clase.  
- **protected**: accesible dentro de la clase y sus herederas.

Ejemplo:
```ts
class Persona {
  public nombre: string;
  private edad: number;
  protected documento: string;

  constructor(nombre: string, edad: number, documento: string) {
    this.nombre = nombre;
    this.edad = edad;
    this.documento = documento;
  }
}
```

---

## 4. ¿Qué es un readonly y para qué se usa?
Sirve para definir propiedades que **no cambian después de inicializarse**.  
```ts
class Carro {
  readonly marca: string = "Toyota";
}
```

---

## 5. ¿Cómo se definen clases y objetos en TS?
```ts
class Animal {
  nombre: string;
  constructor(nombre: string) {
    this.nombre = nombre;
  }
}
let perro = new Animal("Firulais");
```

---

## 6. ¿Qué son los constructores y para qué sirven?
El **constructor** es un método especial que se ejecuta cuando creamos un objeto.  
Sirve para inicializar propiedades.  
```ts
class Estudiante {
  constructor(public nombre: string) {}
}
let e = new Estudiante("Andrey");
```

---

## 7. ¿Qué es la herencia en TS y cómo se implementa (extends / super)?
La herencia permite que una clase **herede atributos y métodos** de otra.  
```ts
class Animal {
  sonido() { console.log("Sonido genérico"); }
}
class Perro extends Animal {
  sonido() { console.log("Guau"); }
}
```

---

## 8. ¿Qué significa polimorfismo en el contexto de TS?
El polimorfismo significa que un mismo método puede **tener distintos comportamientos** según la clase que lo implemente.  
```ts
let a: Animal = new Perro();
a.sonido(); // "Guau"
```

---

## 9. ¿Qué son las clases abstractas y qué diferencia tienen con una clase normal?
- Una **clase abstracta** no se puede instanciar.  
- Sirve como **modelo base** para otras clases.  
- Puede tener métodos abstractos (sin implementación).

```ts
abstract class Figura {
  abstract area(): number;
}
class Cuadrado extends Figura {
  constructor(private lado: number) { super(); }
  area() { return this.lado * this.lado; }
}
```

---

## 10. ¿Qué es una interface en TS y en qué se diferencia de una clase abstracta?
- Una **interface** solo define la forma de un objeto (sin implementación).  
- Una **clase abstracta** sí puede contener código.

```ts
interface Volador {
  volar(): void;
}
class Pajaro implements Volador {
  volar() { console.log("Vuelo alto"); }
}
```

---

## 11. Ejemplo mínimo de cada pilar de POO en TS
- **Abstracción**: `abstract class Figura { abstract area(): number; }`
- **Encapsulamiento**: `private edad: number;`
- **Herencia**: `class Perro extends Animal {}`
- **Polimorfismo**: `animal.sonido(); // Puede variar según la clase`

---

## 12. Configuración de TypeScript con Node JS y VS Code
1. Instalar TypeScript de forma global:  
   ```bash
   npm install -g typescript ts-node
   ```
2. Crear archivo de configuración:  
   ```bash
   tsc --init
   ```
3. Ejecutar código con:  
   ```bash
   ts-node archivo.ts
   ```
4. Compilar a JavaScript:  
   ```bash
   tsc archivo.ts
   ```

---

📌 **Ejemplo práctico:**  
```ts
class Persona {
  constructor(public nombre: string) {}
  saludar() { console.log("Hola, soy " + this.nombre); }
}
let yo = new Persona("Andrey");
yo.saludar(); // Hola, soy Andrey
```
