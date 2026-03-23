import { Component } from '@angular/core';
import { Pelicula } from '../../models/pelicula.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-peliculas',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-peliculas.html',
  styleUrl: './admin-peliculas.css',
})
export class AdminPeliculas {

  // Variables publicas
  public peliculas: Pelicula[] = [];
  public nombrePelicula: string = "";
  public sinopsisPelicula: string = "";

  // Constructor de la clase
  constructor() {
    this.peliculas = [
      new Pelicula(1, "Rapidos y Furiosos", "Pelicula de automoviles"),
      new Pelicula(2, "Demon Slayer", "Pelicula de cazadores de demonios"),
      new Pelicula(3, "Jujutsu Kaisen 0", "Pelicula de hechiceros"),
      new Pelicula(4, "El bromas", "Pelicula del joker"),
    ]
  }

  guardarPelicula(): void {

    const idNuevo: number = this.peliculas.length + 1;
    const nuevaPelicula: Pelicula = new Pelicula(idNuevo, this.nombrePelicula, this.sinopsisPelicula);

    this.peliculas.push(nuevaPelicula);

  }
}
