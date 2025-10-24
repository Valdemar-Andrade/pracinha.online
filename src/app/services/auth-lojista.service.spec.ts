import { TestBed } from '@angular/core/testing';

import { AuthLojistaService } from './auth-lojista.service';

describe('AuthLojistaService', () => {
  let service: AuthLojistaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthLojistaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
