import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjetCard } from '../projet.model';

@Component({
  selector: 'app-projet-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './projet-card.html',
  styleUrl: './projet-card.css',
})
export class ProjetCardComponent {
  @Input() data!: ProjetCard;
}
