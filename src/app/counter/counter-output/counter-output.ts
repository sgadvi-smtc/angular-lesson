import { Component, OnInit } from '@angular/core';
import {Store} from '@ngrx/store';
@Component({
  selector: 'app-counter-output',
  imports: [],
  templateUrl: './counter-output.html',
  styleUrl: './counter-output.css',
})
export class CounterOutput implements OnInit {
  counter!:number;
  constructor (private store:Store<{counter:{counter:number} } >) {}
  ngOnInit(){
    this.store.select('counter').subscribe((state)=>{
      this.counter=state.counter;
    });
  }
}
