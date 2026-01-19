import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardForm1Component } from './card-form1.component';

describe('CardForm1Component', () => {
  let component: CardForm1Component;
  let fixture: ComponentFixture<CardForm1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardForm1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardForm1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
