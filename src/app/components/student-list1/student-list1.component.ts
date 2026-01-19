import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from 'src/app/consts/student';

@Component({
  selector: 'app-student-list1',
  templateUrl: './student-list1.component.html',
  styleUrls: ['./student-list1.component.scss']
})
export class StudentList1Component implements OnInit {
  @Input()std !:Array<Istd>
  @Output()emitremoveid: EventEmitter<Istd> = new EventEmitter<Istd>()
  @Output()emitEditstd: EventEmitter<Istd> = new EventEmitter<Istd>();
  constructor() { }

  ngOnInit(): void {
  }

  onRemovestd(r: Istd){
    this.emitremoveid.emit(r)
  }

  onstdEdit(Eid: Istd){
    this.emitEditstd.emit(Eid)
  }

}
