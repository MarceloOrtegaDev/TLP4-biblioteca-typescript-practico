# 1. ¿Qué diferencia existe entre extends y implements en TypeScript?
   ### Una es para pasarle todas las propiedades y metodos de una clase y otra la de una interfaz
# 3. ¿Qué ventajas ofrece el tipado fuerte en funciones y clases?
  ### Que no se ingresen datos que puedan afectar al funcionamiento del sistema y así evitar problemas
# 4. ¿Qué significa que una clase sea abstracta?
  ### Que se puedan utilizar para crear clases hijas y traspasar sus métodos y propiedades
# 5. ¿Por qué conviene usar getters y setters para el encapsulamiento?
  ### Porque permiten acceder a propiedades privadas de una clase u objeto y que no sean manipulados fuera de la misma, evitando mala utilizanción.
# 6. Ejemplificar cómo tipar:
## a. Una función con parámetros obligatorios y opcionales.
```bash

  function sumar(a: number, b: number, c?: number): number {
    return a + b + (c ?? 0); // si c no se pasa, se suma 0 pirqye es opcional
}
```
## b. Una función que devuelve una Promise.
```bash
  const suma = async (a: number, b: number): Promise<number> => {
  return a + b;
};
```
