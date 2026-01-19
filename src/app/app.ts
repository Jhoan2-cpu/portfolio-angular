import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import AOS from 'aos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portfolio-angular');

  constructor() {
    // Inicializar AOS
    AOS.init({
      duration: 300, // Duración de la animación en ms
      once: false, // Si true, la animación ocurre solo una vez
      mirror: true // Si true, los elementos se animan al hacer scroll hacia arriba también
    });
  }
}
