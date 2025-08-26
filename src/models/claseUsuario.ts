import { IUsuario } from "../interfaces/interfaces.js";
import { Material } from "./claseMaterial.js";

export class Usuario implements IUsuario {
    public materialesPrestados: string[] = [];
    public ultimaPrestacion!: string;

    constructor(materialesPrestados: string[], ultimaPrestacion: string, public id: number, public nombre: string) {
        this.id = id;
        this.nombre = nombre;
        this.ultimaPrestacion = ultimaPrestacion;
        this.materialesPrestados = materialesPrestados;
    }

    prestar(material: Material): void {
        if (!material.disponible) {
            console.log(`"${material.titulo}" no está disponible para préstamo.`);
            return;
        }

        material.disponible = false;
        this.materialesPrestados.push(material.titulo);
        this.ultimaPrestacion = material.titulo;

        console.log(`${this.nombre} ha prestado el material: ${material.titulo}`);
    }

    mostrarPrestados(): void {
        if (this.materialesPrestados.length === 0) {
            console.log(`${this.nombre} no prestó nada`);
        } else {
            console.log(`${this.nombre} prestó: ${this.materialesPrestados.join(", ")}`);
        }
    }

    mostrarUltimaPrestacion(): void {
        if (!this.ultimaPrestacion) {
            console.log(`${this.nombre} no prestó nada todavía`);
        } else {
            console.log(`Última prestación de ${this.nombre}: ${this.ultimaPrestacion}`);
        }
    }
}
