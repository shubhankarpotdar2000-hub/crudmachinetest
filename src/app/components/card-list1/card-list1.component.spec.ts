import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardList1Component } from './card-list1.component';

describe('CardList1Component', () => {
  let component: CardList1Component;
  let fixture: ComponentFixture<CardList1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardList1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardList1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
