import { Router } from '@angular/router';
import { AuthLojistaService } from '../../services/auth-lojista.service';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthLojistaGuard {

  constructor(private auth: AuthLojistaService, private router: Router) { }

  canActivate(): boolean {
    if (this.auth.isAuthenticated()) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
};
