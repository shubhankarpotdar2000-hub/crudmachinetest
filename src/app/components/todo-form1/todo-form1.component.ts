import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/consts/todo';

@Component({
  selector: 'app-todo-form1',
  templateUrl: './todo-form1.component.html',
  styleUrls: ['./todo-form1.component.scss']
})
export class TodoForm1Component implements OnInit, OnChanges {
@ViewChild('todoForm')todoForm !: NgForm
isInEditMode: boolean = false;
@Output() emitAddtodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
@Input() I !: Itodo;
@Output()emitUpdate: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['I']['currentValue']){
      this.isInEditMode = true;
      this.todoForm.form.patchValue(changes['I']['currentValue'])
    }
  }

  ontodoAdd(){
    if(this.todoForm.valid){
      let todoobj: Itodo = {
        ...this.todoForm.value,
        todoId: Date.now().toString()
      }
      this.todoForm.reset()
      this.emitAddtodo.emit(todoobj)
      
    }
  }

  onUpdatetodo(){
    if(this.todoForm.valid){
      let UPDATE : Itodo = {
        ...this.todoForm.value,
        todoId: this.I.todoId
      }
      this.isInEditMode=false
      this.emitUpdate.emit(UPDATE)
    }
}
}
