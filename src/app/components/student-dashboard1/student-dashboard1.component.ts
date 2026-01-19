import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Istd } from 'src/app/consts/student';
import { studentsData } from 'src/app/models/student';

@Component({
  selector: 'app-student-dashboard1',
  templateUrl: './student-dashboard1.component.html',
  styleUrls: ['./student-dashboard1.component.scss']
})
export class StudentDashboard1Component implements OnInit {
  editst !: Istd
  constructor(
    private _snackbar : MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  students: Array<Istd> = studentsData;

  getAddstd(ad: Istd){
    this.students.unshift(ad)
    this._snackbar.open(`The student with id ${ad.stdid} is added successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 2000
    })
  }

  getremoveid(l:Istd){
    let getIndex = this.students.findIndex(s =>s.stdid == l.stdid)
    this.students.splice(getIndex, 1)
    this._snackbar.open(`The student with id ${l.stdid} is removed successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 2000
    }

    )
  }

  getEditobj(id: Istd){
    this.editst = id
  }

  getUpdateid(up: Istd){
    let UPdatedobj = this.students.findIndex(f => f.stdid === up.stdid)
    this.students[UPdatedobj] = up
    this._snackbar.open(`The student with id ${up.stdid} is updated successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }
}
