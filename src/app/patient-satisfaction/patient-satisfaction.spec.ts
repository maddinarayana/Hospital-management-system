import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientSatisfaction } from './patient-satisfaction';

describe('PatientSatisfaction', () => {
  let component: PatientSatisfaction;
  let fixture: ComponentFixture<PatientSatisfaction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientSatisfaction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientSatisfaction);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
