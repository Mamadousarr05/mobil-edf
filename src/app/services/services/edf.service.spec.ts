import { TestBed } from '@angular/core/testing';

import { EdfService } from './edf.service';

describe('EdfService', () => {
  let service: EdfService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EdfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
