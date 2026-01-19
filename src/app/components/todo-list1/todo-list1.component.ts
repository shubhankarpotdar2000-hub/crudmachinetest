import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from 'src/app/consts/todo';

@Component({
  selector: 'app-todo-list1',
  templateUrl: './todo-list1.component.html',
  styleUrls: ['./todo-list1.component.scss']
})
export class TodoList1Component implements OnInit {
  @Input()todoInfo !: Array<Itodo>
  @Output()emitremoveId: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output()emiteditid: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() { }

  ngOnInit(): void {
  }

  onRemovetodo(removeId:Itodo){
    this.emitremoveId.emit(removeId)
  }

  onEdit(editid: Itodo){
    this.emiteditid.emit(editid)
    
  }

}
