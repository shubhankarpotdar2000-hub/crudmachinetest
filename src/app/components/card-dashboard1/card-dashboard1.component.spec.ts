import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardDashboard1Component } from './card-dashboard1.component';

describe('CardDashboard1Component', () => {
  let component: CardDashboard1Component;
  let fixture: ComponentFixture<CardDashboard1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardDashboard1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardDashboard1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
