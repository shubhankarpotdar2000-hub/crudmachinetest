import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Icard } from 'src/app/consts/card';

@Component({
  selector: 'app-card-list1',
  templateUrl: './card-list1.component.html',
  styleUrls: ['./card-list1.component.scss']
})
export class CardList1Component implements OnInit {
@Input()cardInfo !: Array<Icard>
@Output()emitremoveId: EventEmitter<Icard> = new EventEmitter<Icard>();
@Output()emiteditid: EventEmitter<Icard> = new EventEmitter<Icard>();
  constructor() { }

  ngOnInit(): void {
  }

  onremovecard(r :Icard){
    this.emitremoveId.emit(r)
  }

  onEdit(card: Icard){
    this.emiteditid.emit(card)
  }

}
