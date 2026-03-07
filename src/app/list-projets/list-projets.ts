import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjetCardComponent } from '../projet-card/projet-card';
import { ProjetCard, Projet } from '../projet.model';
import { ProjetService } from '../services/projet-service';

@Component({
  selector: 'app-list-projets',
  imports: [NgClass, ProjetCardComponent, RouterLink],
  templateUrl: './list-projets.html',
  styleUrl: './list-projets.css',
})
export class ListProjetsComponent implements OnInit {

  constructor(private projetService: ProjetService, private cdr: ChangeDetectorRef) {}

  projets: Projet[] = [];

  // Map competence ID -> nom et couleur
  competenceMap: { [key: number]: { nom: string; couleur: string } } = {
    1: { nom: 'Réaliser', couleur: 'primary' },
    2: { nom: 'Optimiser', couleur: 'danger' },
    3: { nom: 'Administrer', couleur: 'success' },
    4: { nom: 'Gérer', couleur: 'warning' },
    5: { nom: 'Conduire', couleur: 'info' },
    6: { nom: 'Collaborer', couleur: 'secondary' },
  };

  cards_pn: ProjetCard[] = [
    {
      id: 1,
      nom: 'Réaliser',
      description:
        'Développer, c\u2019est-à-dire concevoir, coder, tester et intégrer une solution informatique pour un client',
      couleur: 'primary',
    },
    {
      id: 2,
      nom: 'Optimiser',
      description:
        'Proposer des applications informatiques optimisées en fonction de critères spécifiques : temps d\u2019exécution, précision, consommation de ressources..',
      couleur: 'danger',
    },
    {
      id: 3,
      nom: 'Administrer',
      description:
        'Installer, configurer, mettre à disposition, maintenir en conditions opérationnelles des infrastructures, des services et des réseaux et optimiser le système informatique d\u2019une organisation',
      couleur: 'success',
    },
    {
      id: 4,
      nom: 'Gérer',
      description:
        'Concevoir, gérer, administrer et exploiter les données de l\u2019entreprise et mettre à disposition toutes les informations pour un bon pilotage de l\u2019entreprise',
      couleur: 'warning',
    },
    {
      id: 5,
      nom: 'Conduire',
      description:
        'Satisfaire les besoins des utilisateurs au regard de la chaîne de valeur du client, organiser et piloter un projet informatique avec des méthodes classiques ou agiles',
      couleur: 'info',
    },
    {
      id: 6,
      nom: 'Collaborer',
      description:
        'Acquérir, développer et exploiter les aptitudes nécessaires pour travailler efficacement dans une équipe informatique',
      couleur: 'secondary',
    },
  ];

  ngOnInit(): void {
    this.projetService.getProjets().subscribe({
      next: (data) => {
        this.projets = data.filter((p) => p.id >= 7);
        console.log('Projets chargés:', this.projets);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erreur chargement projets:', err);
        // Fallback to mock data if fetch fails
        this.projets = [
          {
            id: 7,
            title: 'Mock Project',
            description: 'Mock Description',
            shortDescription: 'Mock Short Description',
            images: [],
            skills: [],
            difficulties: '',
            competences: [1],
          }
        ];
      }
    });
  }

  getCompetenceName(id: number): string {
    return this.competenceMap[id]?.nom || '';
  }

  getCompetenceColor(id: number): string {
    return this.competenceMap[id]?.couleur || 'secondary';
  }
}
