import { UserRole } from './../services/auth-security.service';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthSecurityService } from '../services/auth-security.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard {
  constructor(private auth: AuthSecurityService, private router: Router) {}

  canActivate(route: any): boolean {
    const user = this.auth.getUser();

    if (!user) {
      // não está autenticado → manda pro login
      this.router.navigate(['/security-management/login']);
      return false;
    }
 
    // pega os roles esperados da rota
    const expectedRoles: UserRole[] = route.data?.['roles'] || [];

    if (expectedRoles.length > 0 && !expectedRoles.includes(user.role as UserRole)) {
      // não tem permissão → redireciona
      this.router.navigate(['/security-management/login']);
      return false;
    }

    return true;
  }
}
