import { IbibliotecaItem } from "../interfaces/interfaces.js";

export abstract class Material implements IbibliotecaItem {
    readonly id: number | string;
    titulo: string;
    autor: string;

    constructor(id: number | string, tiutlo: string, autor: string, private estaDisponible: boolean = true) {
        this.id = id;
        this.titulo = tiutlo;
        this.autor = autor;
        this.estaDisponible = estaDisponible;
    }

    mostrarInfo(): void {
        console.log(`ID: ${this.id}, Título: ${this.titulo}, Autor: ${this.autor}`);
    }

    get disponible(): boolean {
        return this.estaDisponible;        
    }

    set disponible(valor: boolean) {
        this.estaDisponible = valor;
    }
}