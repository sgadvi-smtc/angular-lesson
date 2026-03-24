import { Component } from '@angular/core';
import { CounterButtons } from '../counter-buttons/counter-buttons';
import { CounterOutput } from '../counter-output/counter-output';

@Component({
  selector: 'app-counter',
  imports: [CounterOutput, CounterButtons],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

}
