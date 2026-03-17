import { TestBed } from '@angular/core/testing';

import { PatientSatisfaction } from './patient-satisfaction';

describe('PatientSatisfaction', () => {
  let service: PatientSatisfaction;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatientSatisfaction);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
