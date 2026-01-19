import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Imove } from 'src/app/consts/movie';

@Component({
  selector: 'app-movie-list1',
  templateUrl: './movie-list1.component.html',
  styleUrls: ['./movie-list1.component.scss']
})
export class MovieList1Component implements OnInit {

  @Input() movieInfo !: Array<Imove>
  @Output()emitremove: EventEmitter<Imove> = new EventEmitter<Imove>();
  @Output()emitEditm: EventEmitter<Imove> = new EventEmitter<Imove>();
  constructor() { }

  ngOnInit(): void {
  }

  onRemovemovie(remove: Imove){
    this.emitremove.emit(remove)
  }

  onEditmovie(emit : Imove){
    this.emitEditm.emit(emit)
    
  }
  trackById(index:number, movie:Imove){
    return movie.id
  }

}
