import { Component } from '@angular/core';

@Component({
  selector: 'app-accueil',
  imports: [],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class AccueilComponent {
  protected readonly title = 'Adrien Portfolio';

  readonly pathMe = 'assets/images/moi.jpeg';
}
