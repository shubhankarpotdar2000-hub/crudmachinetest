import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Icard } from 'src/app/consts/card';
import { postsArr } from 'src/app/models/card';

@Component({
  selector: 'app-card-dashboard1',
  templateUrl: './card-dashboard1.component.html',
  styleUrls: ['./card-dashboard1.component.scss']
})
export class CardDashboard1Component implements OnInit {
  editvar !: Icard
  constructor(
    private _snackbar:MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  cardsArr: Array<Icard> = postsArr

  getaddcard(add: Icard){
    
    this.cardsArr.unshift(add)
    this._snackbar.open(`the card with id ${add.id} is added successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000  
    })
  }

  onremovecard(rem: Icard){
    let getindex = this.cardsArr.findIndex(t =>t.id == rem.id)
    this.cardsArr.splice(getindex, 1)
    this._snackbar.open(`the card with id ${rem.id} is removed successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  geteditid(editid: Icard){
    this.editvar = editid
  }

  getupdatedcard(upid: Icard){
    let UPDAT = this.cardsArr.findIndex(s => s.id === upid.id)
    this.cardsArr[UPDAT] = upid
    this._snackbar.open(`The card with id ${upid.id} is updated successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration : 2000
    })
   
  }

}
