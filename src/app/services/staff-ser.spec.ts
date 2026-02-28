import { TestBed } from '@angular/core/testing';

import { StaffSer } from './staff-ser';

describe('StaffSer', () => {
  let service: StaffSer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffSer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
