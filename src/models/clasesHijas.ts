import { Material } from "./claseMaterial.js";

export class Libro extends Material {
    constructor (public paginas: number, id: number | string, titulo: string, autor: string, public genero?: string,) {
        super(id, titulo, autor);
        this.paginas = paginas;
        this.genero = genero;
    }
    
}

export class Revista extends Material {
    constructor (public edicion: string ,id: number | string, titulo: string, autor: string) {
        super(id, titulo, autor);
    }
    
}