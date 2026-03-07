import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProjetComponent } from './projet/projet';
import { Navbar } from "./navbar/navbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProjetComponent, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {

}
