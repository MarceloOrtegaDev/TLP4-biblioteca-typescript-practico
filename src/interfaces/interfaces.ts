import { Material } from "../models/claseMaterial.js";
export interface IbibliotecaItem {
    readonly id: number | string,
    titulo: string,
    autor: string,
    mostrarInfo(): void;
}

export interface IUsuario {
    id: number,
    nombre: string,
    prestar: (material: Material) => void;
}