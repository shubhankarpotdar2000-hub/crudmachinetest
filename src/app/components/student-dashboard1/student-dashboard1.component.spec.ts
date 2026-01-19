import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentDashboard1Component } from './student-dashboard1.component';

describe('StudentDashboard1Component', () => {
  let component: StudentDashboard1Component;
  let fixture: ComponentFixture<StudentDashboard1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentDashboard1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentDashboard1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
