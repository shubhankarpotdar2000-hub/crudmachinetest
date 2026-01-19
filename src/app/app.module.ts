import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { TodoDashboard1Component } from './components/todo-dashboard1/todo-dashboard1.component';
import { TodoForm1Component } from './components/todo-form1/todo-form1.component';
import { TodoList1Component } from './components/todo-list1/todo-list1.component';
import { StudentDashboard1Component } from './components/student-dashboard1/student-dashboard1.component';
import { StudentForm1Component } from './components/student-form1/student-form1.component';
import { StudentList1Component } from './components/student-list1/student-list1.component';
import { CardDashboard1Component } from './components/card-dashboard1/card-dashboard1.component';
import { CardForm1Component } from './components/card-form1/card-form1.component';
import { CardList1Component } from './components/card-list1/card-list1.component';
import { MovieDashboardComponent } from './components/movie-dashboard/movie-dashboard.component';
import { MovieForm1Component } from './components/movie-form1/movie-form1.component';
import { MovieList1Component } from './components/movie-list1/movie-list1.component';
import { FormsModule } from '@angular/forms';
import {MatSnackBarModule} from '@angular/material/snack-bar';


@NgModule({
  declarations: [
    AppComponent,
    TodoDashboard1Component,
    TodoForm1Component,
    TodoList1Component,
    StudentDashboard1Component,
    StudentForm1Component,
    StudentList1Component,
    CardDashboard1Component,
    CardForm1Component,
    CardList1Component,
    MovieDashboardComponent,
    MovieForm1Component,
    MovieList1Component
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
