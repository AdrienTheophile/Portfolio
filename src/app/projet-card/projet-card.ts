import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjetCard } from '../projet.model';

@Component({
  selector: 'app-projet-card',
  imports: [CommonModule],
  templateUrl: './projet-card.html',
  styleUrl: './projet-card.css',
})
export class ProjetCardComponent {
  @Input() data!: ProjetCard;
}
