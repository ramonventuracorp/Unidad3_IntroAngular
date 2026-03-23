import { Component } from '@angular/core';
import { Pelicula } from '../../models/pelicula.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-peliculas',
  imports: [CommonModule],
  templateUrl: './admin-peliculas.html',
  styleUrl: './admin-peliculas.css',
})
export class AdminPeliculas {

  // Constructor de la clase
  public peliculas: Pelicula[] = [];

  constructor() {
    this.peliculas = [
      new Pelicula(1, "Rapidos y Furiosos", "Pelicula de automoviles"),
      new Pelicula(2, "Demon Slayer", "Pelicula de cazadores de demonios"),
      new Pelicula(3, "Jujutsu Kaisen 0", "Pelicula de hechiceros"),
      new Pelicula(3, "Jujutsu Kaisen 0", "Pelicula de hechiceros"),
      new Pelicula(3, "Jujutsu Kaisen 0", "Pelicula de hechiceros"),
      new Pelicula(3, "Jujutsu Kaisen 0", "Pelicula de hechiceros"),
    ]
  }
}
