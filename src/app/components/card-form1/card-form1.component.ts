import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Icard } from 'src/app/consts/card';

@Component({
  selector: 'app-card-form1',
  templateUrl: './card-form1.component.html',
  styleUrls: ['./card-form1.component.scss']
})
export class CardForm1Component implements OnInit, OnChanges {
@ViewChild('cardForm')cardForm !: NgForm
isInEditMode :boolean = false
@Output() emitaddcard: EventEmitter<Icard> = new EventEmitter<Icard>();
@Input() editInfo !: Icard
@Output() emitupdateid: EventEmitter<Icard> = new EventEmitter<Icard>();
  constructor() { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['editInfo']['currentValue']){
      this.isInEditMode=true
      this.cardForm.form.patchValue(changes['editInfo']['currentValue'])
    }
  }

  onAddcard(){
    if(this.cardForm.valid){
      let addobj: Icard = {
        ...this.cardForm.value,
        id: Date.now().toString()
      }

      this.emitaddcard.emit(addobj)
    }
  }

  onupdatecard(){
    if(this.cardForm.valid){
      let Updatobj:Icard = {
        ...this.cardForm.value,
        id: this.editInfo.id
      }
      this.emitupdateid.emit(Updatobj)
      this.cardForm.reset()
      this.isInEditMode = false
    }
  }

}
