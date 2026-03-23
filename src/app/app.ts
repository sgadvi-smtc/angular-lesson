import { Component, signal } from '@angular/core';
import { Counter } from "./counter/counter/counter";

@Component({
  selector: 'app-root',
  imports: [ Counter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ngrx-store');
}
