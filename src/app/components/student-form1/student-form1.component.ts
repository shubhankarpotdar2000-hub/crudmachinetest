import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/consts/student';

@Component({
  selector: 'app-student-form1',
  templateUrl: './student-form1.component.html',
  styleUrls: ['./student-form1.component.scss']
})
export class StudentForm1Component implements OnInit , OnChanges {
  @ViewChild('studentForm')studentForm !: NgForm
  isInEditMode : boolean = false;
  @Output()emitAddstd : EventEmitter<Istd> =new EventEmitter<Istd>(); 
  @Input() getEditstd !: Istd
  @Output() emitUpdate: EventEmitter<Istd> = new EventEmitter<Istd>();
  constructor() { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getEditstd']['currentValue']){
      this.isInEditMode = true
      this.studentForm.form.patchValue(changes['getEditstd']['currentValue'])
    }
  }

  onstdAdd(){
    if(this.studentForm.valid){
      let stdo: Istd ={
        ...this.studentForm.value,
        stdid: Date.now().toString()
      }
      this.emitAddstd.emit(stdo)
    }
  }

  onUpdate(){
    if(this.studentForm.valid){
      let updatedobj: Istd ={
        ...this.studentForm.value,
        stdid: this.getEditstd.stdid
      }
      this.isInEditMode=false;
      this.studentForm.reset()
      this.emitUpdate.emit(updatedobj)
    }
  }
  

}
