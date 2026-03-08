import { Routes } from '@angular/router';
import { ProjetComponent } from './projet/projet';
import { AccueilComponent } from './accueil/accueil';
import { ListProjetsComponent } from './list-projets/list-projets';
import { projetResolver } from './projet.resolver';
import { CompetencesComponent } from './competences/competences';
import { MoncvComponent } from './moncv/moncv';
import { ContactComponent } from './contact/contact';

export const routes: Routes = [
  { path: '', component: AccueilComponent },
  { path: 'accueil', component: AccueilComponent },
  { path: 'projets', component: ListProjetsComponent },
  { path: 'competences', component: CompetencesComponent },
  { path: 'experiences', loadComponent: () => import('./experiences/experiences').then(m => m.Experiences) },
  { path: 'cv', component: MoncvComponent },
  { path: 'contact', component: ContactComponent },

  {
    path: 'projet/:id',
    component: ProjetComponent,
    resolve: {
      projetParam: projetResolver,
    },
  },
];
