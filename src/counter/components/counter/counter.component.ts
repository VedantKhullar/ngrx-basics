import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { decrement, increment, reset } from '../../store/counter.action';
import { Observable } from 'rxjs';
import { countSelector } from '../../store/counter.selector';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss'
})
export class CounterComponent {

  count$!: Observable<number>;

  constructor(private store: Store){
    this.count$ = this.store.select(countSelector)
  }

  increment(){
    this.store.dispatch(increment());   
  }

  decrement(){
    this.store.dispatch(decrement());
  }

  reset(){
    this.store.dispatch(reset());
  }
}
