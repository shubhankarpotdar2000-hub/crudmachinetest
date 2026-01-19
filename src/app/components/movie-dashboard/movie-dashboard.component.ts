import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Imove } from 'src/app/consts/movie';
import { movieArray } from 'src/app/models/movie';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
  EditMovie !: Imove
  constructor(
    private _snackbar: MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  movieArr : Array<Imove> = movieArray;

  getaddmovei(addm: Imove){
    this.movieArr.unshift(addm)
    this._snackbar.open(`The moviecard with id ${addm.id} is added successfully`,'close',{
      verticalPosition: 'top',
      horizontalPosition: 'left',
      duration: 3000
    }
    
    )
  }

  getremovemovie(re: Imove){
    let getIndex = this.movieArr.findIndex(f => f.id == re.id)
    this.movieArr.splice(getIndex, 1)
    this._snackbar.open(`The movie card with id ${re.id} is removed successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  geteditmovei(ii: Imove){
    this.EditMovie = ii
  }

  getupdatem(t : Imove){
    let UPDAT = this.movieArr.findIndex(a => a.id === t.id)
    this.movieArr[UPDAT] = t
    this._snackbar.open(`The moviecard with id ${t.id} is updated successfully`,'close',{
      horizontalPosition:'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

}
