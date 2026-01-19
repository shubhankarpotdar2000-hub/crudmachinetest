import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Itodo } from 'src/app/consts/todo';
import { todoArr } from 'src/app/models/todo';

@Component({
  selector: 'app-todo-dashboard1',
  templateUrl: './todo-dashboard1.component.html',
  styleUrls: ['./todo-dashboard1.component.scss']
})
export class TodoDashboard1Component implements OnInit {
  Etodo !: Itodo
  constructor(
    private _snackbar: MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  todosArr : Array<Itodo> = todoArr;


  getAddtodoItem(ad : Itodo){
    this.todosArr.unshift(ad)
    this._snackbar.open(`The todoItem with id ${ad.todoId} is added successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  getremovedId(rid:Itodo){
    let getIndex = this.todosArr.findIndex(t =>t.todoId == rid.todoId)
    this.todosArr.splice(getIndex,1)
    this._snackbar.open(`The todoItem with id ${rid.todoId} is removed successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  geteditid(edit:Itodo){
    this.Etodo = edit
  }

  getUpdatetodo(up: Itodo){
    let u = this.todosArr.findIndex(t =>t.todoId === up.todoId)
    this.todosArr[u] = up
    this._snackbar.open(`The todoItem with id ${up.todoId} is updated successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 2000
    })
  }
}
