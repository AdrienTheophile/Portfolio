import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { map } from 'rxjs/operators';
import { ProjetService } from './services/projet-service';
import { Projet } from './projet.model';

export const projetResolver: ResolveFn<Projet | undefined> = (route: ActivatedRouteSnapshot) => {

  const id = Number(route.paramMap.get('id'));
  const service = inject(ProjetService);

  return service.getProjetById(id)
};
