import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Projet } from '../projet.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjetService {
  constructor(private http: HttpClient) {}

  private path: string = 'assets/data/projets.json';

  public getProjets() {
    return this.http.get<Projet[]>(this.path);
  }

  public getProjetById(id: number) {
    return this.getProjets().pipe(
      map((projets) => projets.find((p) => p.id === id))
    );
  }
}
