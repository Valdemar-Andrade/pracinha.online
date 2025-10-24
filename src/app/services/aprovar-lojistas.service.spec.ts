import { TestBed } from '@angular/core/testing';

import { AprovarLojistasService } from './aprovar-lojistas.service';

describe('AprovarLojistasService', () => {
  let service: AprovarLojistasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AprovarLojistasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
