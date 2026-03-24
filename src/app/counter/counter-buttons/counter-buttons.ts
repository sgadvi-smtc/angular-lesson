import { Component } from '@angular/core';
import {Store} from '@ngrx/store';

@Component({
  selector: 'app-counter-buttons',
  imports: [],
  templateUrl: './counter-buttons.html',
  styleUrl: './counter-buttons.css',
})
export class CounterButtons {
  constructor(private store:Store<{counter:{counter:number} }>) {}
  onIncrement() {

    this.store.dispatch({type:'[Counter] Increment'})
  }
  onDecrement() {
    this.store.dispatch({type:'[Counter] Decrement'})
  }
  onReset() {
    this.store.dispatch({type:'[Counter] Reset'})
  }
}
