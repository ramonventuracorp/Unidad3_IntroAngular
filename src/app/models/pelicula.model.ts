export class Pelicula {

    id: number;
    nombre: string;
    sinopsis: string;

    constructor(id: number, nombre: string, sinopsis: string) {
        this.id = id;
        this.nombre = nombre;
        this.sinopsis = sinopsis;
    }
}