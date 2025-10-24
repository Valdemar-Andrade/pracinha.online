import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthSecurityService } from '../../services/auth-security.service';

@Injectable({ providedIn: 'root' })
export class AuthSecutiryGuard  {
  constructor(private auth: AuthSecurityService, private router: Router) { }

  canActivate(): boolean {
    if (this.auth.isAuthenticated()) {
      return true;
    }
    this.router.navigate(['/security-management/login']);
    return false;
  }
}
