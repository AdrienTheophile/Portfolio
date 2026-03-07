import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Projet } from '../projet.model';

@Component({
  selector: 'app-projet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projet.html',
  styleUrl: './projet.css',
})

export class ProjetComponent implements OnInit {
  constructor(private route: ActivatedRoute) {}

  projet!: Projet;
  currentImageIndex: number = 0; // pour le carrousel d'images

  ngOnInit(): void {
    const data = this.route.snapshot.data['projetParam'];

    if (data) {
      this.projet = data;
    }
  }

  nextImage(): void {
    if (this.projet && this.projet.images.length > 0) {
      if (this.currentImageIndex < this.projet.images.length - 1) {
        this.currentImageIndex++;
      } else {
        this.currentImageIndex = 0;
      }
    }
  }

  prevImage(): void {
    if (this.projet && this.projet.images.length > 0) {
      if (this.currentImageIndex > 0) {
        this.currentImageIndex--;
      } else {
        this.currentImageIndex = this.projet.images.length - 1;
      }
    }
  }
}
