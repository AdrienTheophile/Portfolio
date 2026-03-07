import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Projet } from '../projet.model';

@Component({
  selector: 'app-projet',
  standalone: true,
  imports: [],
  templateUrl: './projet.html',
  styleUrl: './projet.css',
})
export class ProjetComponent implements OnInit {
  constructor(private route: ActivatedRoute, private cdr: ChangeDetectorRef) {}

  projet!: Projet;
  currentImageIndex: number = 0;
  
  // Drag handling variables
  private startX = 0;
  private isDragging = false;
  private isClick = true; // Permet de différencier le "clic" du "drag"

  ngOnInit(): void {
    const data = this.route.snapshot.data['projetParam'];

    if (data) {
      this.projet = data;
      this.cdr.detectChanges();
    }
  }

  // == Logique du Coverflow ==

  getPrevIndex(): number {
    return (this.currentImageIndex - 1 + this.projet.images.length) % this.projet.images.length;
  }
  
  getNextIndex(): number {
    return (this.currentImageIndex + 1) % this.projet.images.length;
  }

  nextImage(): void {
    if (!this.projet || this.projet.images.length <= 1) return;
    this.currentImageIndex = this.getNextIndex();
    this.cdr.detectChanges();
  }
  
  prevImage(): void {
    if (!this.projet || this.projet.images.length <= 1) return;
    this.currentImageIndex = this.getPrevIndex();
    this.cdr.detectChanges();
  }
  
  isModalOpen: boolean = false;

  goToImage(index: number): void {
    if (!this.isClick) return;
    if (this.currentImageIndex === index) return;
    this.currentImageIndex = index;
    this.cdr.detectChanges();
  }

  openLightbox(index: number): void {
    if (!this.isClick) return;
    if (this.currentImageIndex === index) {
      // Clic sur l'image centrale => On l'ouvre en grand
      this.isModalOpen = true;
      this.cdr.detectChanges();
    } else {
      // Clic sur une image du côté => On la met au centre
      this.goToImage(index);
    }
  }

  closeLightbox(): void {
    this.isModalOpen = false;
    this.cdr.detectChanges();
  }

  // == Logique du Drag & Swipe ==
  
  onDragStart(e: MouseEvent | TouchEvent): void {
    this.isDragging = true;
    this.isClick = true; // On assume que c'est un clic pour commencer
    this.startX = this.getClientX(e);
  }
  
  onDragMove(e: MouseEvent | TouchEvent): void {
    if (!this.isDragging) return;
    
    const currentX = this.getClientX(e);
    // Si la souris bouge de plus de 10px, c'est considéré comme un drag, pas un clic
    if (Math.abs(currentX - this.startX) > 10) {
      this.isClick = false; 
    }
  }
  
  onDragEnd(e: MouseEvent | TouchEvent): void {
    if (!this.isDragging) return;
    this.isDragging = false;
    
    // On doit passer true pour récupérer changedTouches dans l'événement touchend
    const endX = this.getClientX(e, true);
    const diff = endX - this.startX;
    
    // Seuil de 50px pour déclencher le changement d'image
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        this.prevImage(); // Swipe à droite -> Image précédente
      } else {
        this.nextImage(); // Swipe à gauche -> Image suivante
      }
    }
  }
  
  private getClientX(e: MouseEvent | TouchEvent, isEnd = false): number {
    if ('touches' in e) {
      return isEnd ? (e as TouchEvent).changedTouches[0].clientX : (e as TouchEvent).touches[0].clientX;
    }
    return (e as MouseEvent).clientX;
  }
}
