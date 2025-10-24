import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authLojistaGuard } from './auth-lojista.guard';

describe('authLojistaGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => authLojistaGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
