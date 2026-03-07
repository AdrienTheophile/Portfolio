import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjetCardComponent } from '../projet-card/projet-card';
import { ProjetCard } from '../projet.model';


@Component({
  selector: 'app-list-projets',
  imports: [CommonModule, ProjetCardComponent],
  templateUrl: './list-projets.html',
  styleUrl: './list-projets.css',
})
export class ListProjetsComponent {
  cards_pn: ProjetCard[] = [
    {
      id: 1,
      nom: 'Réaliser',
      description:
        'Développer, c’est-à-dire concevoir, coder, tester et intégrer une solution informatique pour un client',
      couleur: 'primary',
    },
    {
      id: 2,
      nom: 'Optimiser',
      description:
        'Proposer des applications informatiques optimisées en fonction de critères spécifiques : temps d’exécution, précision, consommation de ressources..',
      couleur: 'danger',
    },
    {
      id: 3,
      nom: 'Administrer',
      description:
        'Installer, configurer, mettre à disposition,maintenir en conditions opérationnelles desinfrastructures, des services et des réseaux etoptimiser le système informatique d’uneorganisation',
      couleur: 'success',
    },
    {
      id: 4,
      nom: 'Gérer',
      description:
        'Concevoir, gérer, administrer et exploiter les données de l’entreprise et mettre à disposition toutes les informations pour un bon pilotage de l’entreprise',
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
}
