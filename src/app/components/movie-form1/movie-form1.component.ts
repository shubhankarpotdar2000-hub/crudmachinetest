import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Imove } from 'src/app/consts/movie';

@Component({
  selector: 'app-movie-form1',
  templateUrl: './movie-form1.component.html',
  styleUrls: ['./movie-form1.component.scss']
})
export class MovieForm1Component implements OnInit, OnChanges {
  @ViewChild('moviecard')moviecard !: NgForm
  @Output()emitaddmovie: EventEmitter<Imove> = new EventEmitter<Imove>()
  @Input()Editinfo !: Imove
  @Output() emitupdatemovie: EventEmitter<Imove>=new EventEmitter<Imove>();
  constructor() { }
  isInEditMode : boolean = false;

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
   if(!!changes['Editinfo']['currentValue']){
    this.isInEditMode=true
    this.moviecard.form.patchValue(changes['Editinfo']['currentValue'])
   }
      
    
  }

  onAddmovie(){
    if(this.moviecard.valid){
      let addobj : Imove ={
        ...this.moviecard.value,
        id: Date.now().toString()
      }
      this.emitaddmovie.emit(addobj)
    }
  }

  onUpdate(){
    if(this.moviecard.valid){
      let UPDATED_OBJ : Imove = {
      ...this.moviecard.value,
      id: this.Editinfo.id
    }
    this.emitupdatemovie.emit(UPDATED_OBJ)
    this.moviecard.reset()
    this.isInEditMode=false

    }
  }

}
